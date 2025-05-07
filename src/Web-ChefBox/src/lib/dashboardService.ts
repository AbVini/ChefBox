import { DashboardTotals } from "@/types/dashboardTotals";
import api from "./api";
import { ServiceResult } from "@/types/serviceResult";
import { Order } from "@/types";

const BASE_URL = "/dashboard";

export const dashboardService = {

  async getDashboardTotals(): Promise<ServiceResult<DashboardTotals>> {
    try {
      const response = await api.get<ServiceResult<DashboardTotals>>(`${BASE_URL}/totals`);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar totalizadores do dashboard:", error);
      return {
        success: false,
        message: "Não foi possível carregar os dados do dashboard"
      };
    }
  },
  
  async getLatestOrders(): Promise<Order[]> {
    try {
      const response = await api.get<Order[]>(`${BASE_URL}/latest-orders`);
      return response.data;
    } catch (error) {
      console.log("Erro ao buscar pedidos recentes:", error);
      return [];
    }
  }
};