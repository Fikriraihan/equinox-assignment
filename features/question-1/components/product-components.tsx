"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";

import { useTranslations } from "next-intl";
import ProductPagination from "./product-pagination";
import { Product } from "../DAO/product.dao";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

interface ProductComponentProps {
  currentProducts: Product[];
  handleDelete: (id: number) => void;
  handlePageChange: (page: number) => void;
  handleItemsPerPageChange: (count: number) => void;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
  router: AppRouterInstance;
  setSort: (value: "asc" | "desc") => void;
  sort: "asc" | "desc";
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

import { Input } from "@/components/ui/input";

const ProductComponents = (props: ProductComponentProps) => {
  const {
    currentProducts,
    handleDelete,
    handlePageChange,
    handleItemsPerPageChange,
    totalPages,
    currentPage,
    itemsPerPage,
    router,
    setSort,
    sort,
    searchQuery,
    setSearchQuery,
  } = props;

  const t = useTranslations("Table");
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Input
          placeholder={t("search_placeholder") || "Search products..."}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => {
                    if (sort === "asc") {
                      setSort("desc");
                    } else {
                      setSort("asc");
                    }
                  }}
                  className="flex items-center gap-1 p-0! hover:bg-transparent"
                >
                  {t("name")}
                  {sort === "asc" ? (
                    <ArrowUp className="h-4 w-4" />
                  ) : (
                    <ArrowDown className="h-4 w-4" />
                  )}
                </Button>
              </TableHead>
              <TableHead className="text-right">{t("action")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentProducts.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center text-muted-foreground"
                >
                  {t("no_products")}
                </TableCell>
              </TableRow>
            ) : (
              currentProducts.map((product) => (
                <TableRow
                  key={product.id}
                  className="cursor-pointer"
                  onClick={() => router.push(`/${product.id}`)}
                >
                  <TableCell className="font-medium">{product.id}</TableCell>
                  <TableCell>{product.title}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/${product.id}/edit/`);
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(product.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <ProductPagination
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
        handleItemsPerPageChange={handleItemsPerPageChange}
        itemsPerPage={itemsPerPage}
      />
    </div>
  );
};

export default ProductComponents;
