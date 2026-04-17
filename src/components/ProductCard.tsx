import { Product } from "@/src/types/products";
import { formatPrice } from "@/src/helpers/priceFormatHelper";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} style={{ padding: "1rem", display: "block", minWidth: 0, overflow: "hidden" }}>
      <div style={{ position: "relative", width: "100%", height: "200px" }}>
        <Image src={product.image} alt={product.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" style={{ objectFit: "contain" }} />
      </div>
      <p>{product.rating.rate} | {product.rating.count}</p>
      <p style={{ fontWeight: "bold" }}>{product.title}</p>
      <p style={{ textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>{product.description}</p>
      <p style={{ fontWeight: "bold", color: "red" }}>{formatPrice(product.price)}</p>
    </Link>
  );
}