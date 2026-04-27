import type { OrderItem } from "./OrderItem";

export interface Order {
    orderId: string;
    contactId: string;
    contactName: string;
    contactPhone: string;
    orderType: OrderType;
    items: OrderItem[]
    status: OrderStatus;
    creationDate: Date;
    updateDate: Date;
}

export type OrderType = 'VENTA_MINORISTA' | 'VENTA_MAYORISTA' | 'COMPRA'

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED'