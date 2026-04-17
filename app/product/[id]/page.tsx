import { getProductById } from "@/src/api";
import ProductDetailCard from "@/src/components/ProductDetailCard";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const { data, error } = await getProductById(Number(id));

    if (error || !data) {
        return <div>Error: {error ?? "Product not found"}</div>;
    }

    return (
        <div>
            <h1 style={{ fontSize: "40px", padding: '1rem'}}>Product</h1>
            <ProductDetailCard product={data} />
        </div>
    );
}