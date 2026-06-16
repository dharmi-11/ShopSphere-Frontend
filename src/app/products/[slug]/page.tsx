import { ProductDetailsView } from "@/components/products/product-details-view";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ProductDetailsView slug={slug} />;
}
