import axios from "axios";

export type Rating = "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";

export interface ReviewRequest {
    rating: Rating;
    comment: string;
    createdAt: string;
}

const BASE_URL = "http://localhost:5237"

export const orderReviewService = {
    async addReview(orderId: string, review: ReviewRequest): Promise<void> {
        try {
            await axios.post(`${BASE_URL}/api/order/${orderId}/review`, review);
        } catch (error: any) {
            throw new Error(error?.response?.data?.message || "Erro desconhecido ao enviar avaliação.");
        }
    },
};
