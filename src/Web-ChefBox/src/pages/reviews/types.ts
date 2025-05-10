export interface OrderItem {
    dishId: string;
    dishName: string;
    quantity: number;
}

export interface Review {
    customerId: string;
    customerName: string;
    rating: "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";
    comment: string;
    createdAt: string;
}

export interface ReviewItem {
    review: Review;
    orderItems: OrderItem[];
}
