export interface Product {
    productId: string;
    productCode: string;
    name: string;
    description: string;
    image: string;
    categoryId: string;
    // brand: string;
    stock: number;
    status: ProductStatus;
    creationDate: string;
    updateDate: string;
}

export type ProductStatus = "ACTIVE" | "INACTIVE" | "OUT_OF_STOCK";