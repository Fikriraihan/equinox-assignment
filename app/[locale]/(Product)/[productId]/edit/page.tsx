import EditProductContainers from "@/features/question-1/containers/edit-product-containers";

interface EditProductPageProps {
  params: {
    productId: string;
  };
}

const EditProductPage = async ({ params }: EditProductPageProps) => {
  const { productId } = await params;

  return <EditProductContainers productId={productId} />;
};

export default EditProductPage;
