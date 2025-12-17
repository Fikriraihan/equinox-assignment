import ProductHeader from "@/features/question-1/components/product-header";
import ProductContainers from "@/features/question-1/containers/product-containers";

export default async function Home() {
  return (
    <div className="space-y-4">
      <ProductHeader />
      <ProductContainers />
    </div>
  );
}
