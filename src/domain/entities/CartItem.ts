import type { Product } from "./Product";

export interface CartItem {
    cartItemId: string;
    product: Product;
    quantity: number;
}