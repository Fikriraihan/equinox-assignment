"use client";

import EditProduct from "../components/edit-product";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useProductStore } from "@/store/useProductStore";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import {
  ProductSchema,
  ProductType,
  ProductFormValues,
} from "../schema/product.schema";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiCall } from "@/lib/api";

const UpdateProductApi = async ({
  id,
  data,
}: {
  id: number;
  data: ProductType;
}) => {
  const response = apiCall({
    baseUrl: `https://fakestoreapi.com/products/${id}`,
    options: {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: data.title,
        price: data.price,
        description: data.description,
        category: data.category,
        image: data.image,
      }),
    },
  });

  return response;
};

const EditProductContainers = ({ productId }: { productId: string }) => {
  const t = useTranslations("CreateProduct");

  const tValidation = useTranslations("Validation");

  const router = useRouter();
  const { products, updateProduct } = useProductStore();

  const storedProduct = products.find((p) => p.id === Number(productId));
  const isStoredProductValid = storedProduct && storedProduct.category;

  const { data: apiProduct, isLoading: isProductLoading } = useQuery({
    queryKey: ["product", productId],
    queryFn: () =>
      apiCall<
        ProductType & { id: number; rating?: { rate: number; count: number } }
      >({
        baseUrl: `https://fakestoreapi.com/products/${productId}`,
      }),
    enabled: !isStoredProductValid,
  });

  const productToEdit = isStoredProductValid
    ? storedProduct
    : apiProduct || storedProduct;

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () =>
      apiCall<string[]>({
        baseUrl: "https://fakestoreapi.com/products/categories",
      }),
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const form = useForm<ProductFormValues, any, ProductType>({
    resolver: zodResolver(ProductSchema(tValidation)),
    defaultValues: {
      title: productToEdit?.title || "",
      price: productToEdit?.price || 0,
      description: productToEdit?.description || "",
      category: productToEdit?.category || "",
      image: productToEdit?.image || "",
    },
  });

  useEffect(() => {
    if (productToEdit) {
      form.reset({
        title: productToEdit.title,
        price: productToEdit.price,
        description: productToEdit.description,
        category: productToEdit.category,
        image: productToEdit.image,
      });
    }
  }, [productToEdit, form]);

  const { mutate: updateProductMutate, isPending: isUpdateProductPending } =
    useMutation({
      mutationFn: UpdateProductApi,
      mutationKey: ["updateProduct", productId],
    });

  const handleSubmit = async (data: ProductType) => {
    if (!productToEdit) return;

    updateProductMutate(
      { id: productToEdit.id, data },
      {
        onSuccess: () => {
          updateProduct({
            ...data,
            id: productToEdit.id,
            rating: productToEdit.rating,
          });

          toast.success(t("success_update"));
          router.push("/");
          router.refresh();
        },
        onError: () => {
          updateProduct({
            ...data,
            id: productToEdit.id,
            rating: productToEdit.rating,
          });
          toast.success(t("success_update"));
          router.push("/");
          router.refresh();
        },
      }
    );
  };

  return (
    <EditProduct
      router={router}
      categories={categories || []}
      form={form}
      isUpdateProductPending={isUpdateProductPending}
      handleSubmit={handleSubmit}
      isProductLoading={isProductLoading}
      productToEdit={productToEdit}
    />
  );
};

export default EditProductContainers;
