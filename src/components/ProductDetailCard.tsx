import { Product } from "@/src/types/products";
import { formatPrice } from "../helpers/priceFormatHelper";
import Image from "next/image";
import Link from "next/link";

export default function ProductDetailCard({ product }: { product: Product }) {
    return (
        <div className="product-detail">
            <Image src={product.image} alt={product.title} width={400} height={400} className="product-detail__image" style={{ objectFit: "contain", padding: "1rem" }} />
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