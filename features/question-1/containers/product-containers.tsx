"use client";

import { useQuery } from "@tanstack/react-query";
import ProductComponents from "../components/product-components";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";

import { apiCall } from "@/lib/api";
import { Product } from "../DAO/product.dao";
import { useProductStore } from "@/store/useProductStore";

import { toast } from "sonner";
import DeleteConfirmation from "../components/delete-confirmation";

import { useDebounce } from "use-debounce";
import { useTranslations } from "next-intl";

const fetchProducts = async (params?: {
  queryParams?: Record<string, string | number>;
  urlParams?: (string | number)[];
}) => {
  return apiCall<Product[]>({
    baseUrl: "https://fakestoreapi.com/products",
    ...params,
  });
};

const ProductContainers = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [productToDelete, setProductToDelete] = useState<number | null>(null);
  const tDelete = useTranslations("DeleteConfirmation");

  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const {
    products: storedProducts,
    deletedProductIds,
    deleteProduct,
    searchQuery,
    setSearchQuery,
  } = useProductStore();

  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);

  const { data: apiProducts, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => fetchProducts(),
  });

  const allProducts = useMemo(() => {
    if (!apiProducts) return storedProducts;

    let combined = [
      ...storedProducts,
      ...apiProducts.filter(
        (apiProduct: Product) =>
          !storedProducts.some((sp) => sp.id === apiProduct.id)
      ),
    ];

    combined = combined.filter(
      (product) => !deletedProductIds.includes(product.id)
    );

    if (debouncedSearchQuery) {
      const lowerQuery = debouncedSearchQuery.toLowerCase();
      combined = combined.filter((product) =>
        product.title.toLowerCase().includes(lowerQuery)
      );
    }

    return combined.sort((a, b) => {
      if (sort === "asc") {
        return a.id > b.id ? 1 : -1;
      } else {
        return a.id < b.id ? 1 : -1;
      }
    });
  }, [
    apiProducts,
    storedProducts,
    sort,
    debouncedSearchQuery,
    deletedProductIds,
  ]);

  if (isLoading && !storedProducts.length) {
    return (
      <div className="flex items-center justify-center p-8">Loading...</div>
    );
  }

  const totalPages = Math.ceil(allProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = allProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (count: number) => {
    setItemsPerPage(count);
    setCurrentPage(1);
  };

  const handleDelete = (id: number) => {
    setProductToDelete(id);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete);
      setProductToDelete(null);
      toast.success(tDelete("success_alert"));

      const newTotalItems = allProducts.length - 1;
      const newTotalPages = Math.ceil(newTotalItems / itemsPerPage);

      if (currentPage > newTotalPages && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  return (
    <>
      <ProductComponents
        setSort={setSort}
        sort={sort}
        router={router}
        totalPages={totalPages}
        itemsPerPage={itemsPerPage}
        handlePageChange={handlePageChange}
        handleItemsPerPageChange={handleItemsPerPageChange}
        handleDelete={handleDelete}
        currentPage={currentPage}
        currentProducts={currentProducts}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <DeleteConfirmation
        confirmDelete={confirmDelete}
        productToDelete={productToDelete}
        setProductToDelete={setProductToDelete}
      />
    </>
  );
};

export default ProductContainers;
