import { getProducts } from "@/src/api";
import ProductCard from "@/src/components/ProductCard";

export default async function Home() {
  const { data, error } = await getProducts();

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
