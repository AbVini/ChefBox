import { ReviewItem } from "@/pages/reviews/types";
import api from "./api";

const BASE_URL = "/order/chef";

export const chefReviewService = {

  async getReviewsByChef(): Promise<ReviewItem[]> {
    const response = await api.get<ReviewItem[]>(`${BASE_URL}/reviews`);
    return response.data;
  }
};
