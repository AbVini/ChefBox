import { ReviewRequest } from "@/interfaces/orderReview";
import api from "../api";

export const orderReviewService = {
    async addReview(orderId: string, review: ReviewRequest): Promise<void> {
        try {
            await api.post(`/api/order/${orderId}/review`, review);
        } catch (error: any) {
            throw new Error(error?.response?.data?.message || "Erro desconhecido ao enviar avaliação.");
        }
    },
};
