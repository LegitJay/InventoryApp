export interface Inventory {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    category: string;
    imageUrl: string;
    createdAt: string;
    expirationDate?: string | null;
}
