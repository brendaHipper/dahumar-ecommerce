import type { CartItem } from "./CartItem";

export interface Cart {
    cartId: string;
    cartItems: CartItem[];
    totalItems: number;
    totalQuantify: number
}