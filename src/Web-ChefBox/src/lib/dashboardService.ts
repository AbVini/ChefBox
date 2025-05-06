import { DashboardTotals } from "@/types/dashboardTotals";
import api from "./api";
import { ServiceResult } from "@/types/serviceResult";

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
  }
};