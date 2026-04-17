"use client";

import Link from "next/link";

export default function ProductError({ reset }: { error: Error; reset: () => void }) {
    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h2>Failed to load product</h2>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1rem" }}>
                <button onClick={reset} style={{ padding: "0.5rem 1rem", cursor: "pointer" }}>
                    Try again
                </button>
                <Link href="/" style={{ padding: "0.5rem 1rem", border: "1px solid #000" }}>
                    Back to products
                </Link>
            </div>
        </div>
    );
}
