import { Product } from "@/src/types/products";
import { formatPrice } from "@/src/helpers/priceFormatHelper";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} style={{ padding: "1rem" }}>
      <img src={product.image} alt={product.title} style={{ width: "100%", height: "200px", objectFit: "contain" }} />
      <p>{product.rating.rate} | {product.rating.count}</p>
      <p style={{ fontWeight: "bold" }}>{product.title}</p>
      <p style={{ textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", maxWidth: "200px" }}>{product.description}</p>
      <p style={{ fontWeight: "bold", color: "red" }}>{formatPrice(product.price)}</p>
    </Link>
  );
}