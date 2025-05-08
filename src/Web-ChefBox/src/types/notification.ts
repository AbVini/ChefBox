export interface Notification {
    id: string;
    userId: string;
    orderId: string;
    message: string;
    type: string;
    isRead: boolean;
    createdAt: string;
}

