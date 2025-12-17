"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useParams } from "next/navigation";
import { useProductStore } from "@/store/useProductStore";
import { useQuery } from "@tanstack/react-query";
import { apiCall } from "@/lib/api";
import { Product } from "@/features/question-1/DAO/product.dao";
import { useTranslations } from "next-intl";

const fetchProduct = async (id: string) => {
  return apiCall<Product>({
    baseUrl: `https://fakestoreapi.com/products/${id}`,
  });
};

const ProductDetail = () => {
  const params = useParams();
  const t = useTranslations("DetailProduct");
  const tGlobal = useTranslations("Global");
  const productId = params.productId as string;
  const { products: storedProducts } = useProductStore();

  const localProduct = storedProducts.find(
    (p) => p.id === Number(productId) || p.id.toString() === productId
  );

  const { data: apiProduct, isLoading } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProduct(productId),
    enabled: !localProduct,
  });

  const product = localProduct || apiProduct;

  if (isLoading && !product) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        {tGlobal("back_to_list")}
      </Link>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-lg border bg-white p-8">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {product.title}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground capitalize">
              {product.category}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-3xl font-bold text-primary">
              ${product.price}
            </div>
            <div className="flex items-center space-x-1 rounded-full bg-yellow-100 px-2.5 py-0.5 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-medium">
                {product.rating?.rate || 0} ({product.rating?.count || 0}{" "}
                reviews)
              </span>
            </div>
          </div>

          <Separator />

          <div className="prose prose-stone dark:prose-invert max-w-none">
            <p className="leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <Button size="lg" className="w-full md:w-auto">
              <ShoppingCart className="mr-2 h-5 w-5" />
              {t("add_to_cart")}
            </Button>
            <Button size="lg" variant="outline" className="w-full md:w-auto">
              {t("buy_now")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
