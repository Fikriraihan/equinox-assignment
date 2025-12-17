import { BerryContainer } from "@/features/question-2/containers/berry-container";
import { useTranslations } from "next-intl";

export default function Question2Page() {
  const t = useTranslations("Question2");

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">{t("title")}</h1>
        <p className="text-muted-foreground">{t("description")}</p>
      </div>
      <BerryContainer />
    </div>
  );
}
