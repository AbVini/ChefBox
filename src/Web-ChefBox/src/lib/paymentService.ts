import { PaymentInfo, PaymentType } from "@/types/payment";
import api from "./api";

const BASE_URL = "/chef";

export interface UpdatePaymentInfosDto {
  paymentInfos: {
    paymentType: PaymentType;
    paymentKey: string;
  }[];
}

export const paymentService = {

  async getPaymentInfos(): Promise<PaymentInfo[]> {
    const response = await api.get<PaymentInfo[]>(`${BASE_URL}/payment-infos`);
    return response.data;
  },

  async updatePaymentInfos(updatePaymentInfosDto: UpdatePaymentInfosDto): Promise<PaymentInfo[]> {
    const response = await api.put<PaymentInfo[]>(`${BASE_URL}/payment-infos`, updatePaymentInfosDto);
    return response.data;
  }
};