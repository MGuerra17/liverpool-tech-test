import { Product } from "../types/products";

const API_URL = "https://fakestoreapi.com";

export interface ServiceResponse<T> {
    data: T | null;
    error: string | null;
}

export const getProducts = async (): Promise<ServiceResponse<Product[]>> => {
    try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
            return { data: null, error: "Error fetching products" };
        }

        const data = await response.json();
        return { data, error: null };
    } catch {
        return { data: null, error: "Error fetching products" };
    }
}

export const getProductById = async (id: number): Promise<ServiceResponse<Product>> => {
    try {
        const response = await fetch(`${API_URL}/products/${id}`);

        if (!response.ok) {
            return { data: null, error: "Error fetching product" };
        }

        const data = await response.json();
        return { data, error: null };
    } catch {
        return { data: null, error: "Error fetching product" };
    }
}
