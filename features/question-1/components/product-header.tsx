import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

const ProductHeader = () => {
  const t = useTranslations("ProductPage");

  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-bold">{t("list_product")}</h2>
      <Link href="/add">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {t("add_product")}
        </Button>
      </Link>
    </div>
  );
};

export default ProductHeader;
