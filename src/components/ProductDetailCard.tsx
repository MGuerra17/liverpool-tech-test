import { Product } from "@/src/types/products";
import { formatPrice } from "../helpers/priceFormatHelper";
import Link from "next/link";

export default function ProductDetailCard({ product }: { product: Product }) {
    return (
        <div style={{ display: "flex", maxWidth: "1200px", margin: "0 auto"}}>
            <img src={product.image} alt={product.title} style={{ padding: "1rem" }} />
            <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "1rem"}}>
              <p>{product.category}</p>
              <p style={{ fontSize: "24px" }}>{product.title}</p>
              <p>{product.rating.rate} ({product.rating.count} reviews)</p>

              <p style={{ fontWeight: 600, fontSize: "30px" }}>{formatPrice(product.price)}</p>
              <p>{product.description}</p>
              <div style={{ display: "flex", gap: "1rem" }}>
                <button style={{ padding: "1rem", backgroundColor: "#000", color: "#fff", border: "none", cursor: "pointer" }}>Add to cart</button>
                <Link href="/" style={{ padding: "1rem", backgroundColor: "#fff", border: "1px solid #000", cursor: "pointer" }}>Back to products</Link>
              </div>
            </div>
        </div>
    );
}