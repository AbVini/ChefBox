export interface Order {
    id: string;
    orderNumber: string;
    customerId: string;
    customerName: string;
    customerAddress: string; 
    chefId: string;
    items: OrderItem[];
    totalPrice: number;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
}

export interface OrderItem {
    dishId: string;
    quantity: number;
    dishName: string;
}

export type OrderStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "OUT_FOR_DELIVERY" | "DELIVERED";

