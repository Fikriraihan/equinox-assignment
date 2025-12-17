"use client";

import { useProductStore } from "@/store/useProductStore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ProductSchema,
  ProductType,
  ProductFormValues,
} from "@/features/question-1/schema/product.schema";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { apiCall } from "@/lib/api";
import CreateProduct from "../components/create-product";

const AddProductApi = async (data: ProductType) => {
  const response = apiCall({
    baseUrl: "https://fakestoreapi.com/products",
    options: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: crypto.randomUUID(),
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

const CreateProductContainers = () => {
  const tValidation = useTranslations("Validation");
  const t = useTranslations("CreateProduct");
  const schema = ProductSchema(tValidation);
  const router = useRouter();
  const { addProduct } = useProductStore();

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () =>
      apiCall<string[]>({
        baseUrl: "https://fakestoreapi.com/products/categories",
      }),
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const form = useForm<ProductFormValues, any, ProductType>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      price: 0,
      description: "",
      category: "",
      image: "",
    },
  });

  const { mutate: addProductMutate, isPending: isAddProductPending } =
    useMutation({
      mutationFn: AddProductApi,
      mutationKey: ["addProduct"],
    });

  const handleSubmit = async (data: ProductType) => {
    addProductMutate(data, {
      onSuccess: () => {
        addProduct({
          ...data,
          id: Date.now(),
        });

        toast.success(t("success_alert"));
        router.push("/");
        router.refresh();
      },
    });
  };
  return (
    <CreateProduct
      isCreateProductPending={isAddProductPending}
      categories={categories || []}
      form={form}
      isAddProductPending={isAddProductPending}
      handleSubmit={handleSubmit}
      router={router}
    />
  );
};

export default CreateProductContainers;
