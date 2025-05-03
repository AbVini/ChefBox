import { Notification } from "@/types/notification";
import api from "./api";
import { PaginatedResponse } from "@/types/paginatedResponse";

const BASE_URL = "/notification";

export const notificationService = {

  // Recupera todas as notificacoes do chef
  async getAllNotifications(
    page: number = 1, 
    pageSize: number = 10, 
  ): Promise<{notifications: Notification[], totalRecords: number}> {
    const response = await api.get<PaginatedResponse<Notification>>(BASE_URL, { 
      params: { 
        page,
        pageSize
      } 
    });
    return {
      notifications: response.data.data,
      totalRecords: response.data.totalRecords,
    }
  },
  
  // Recupera notificações não lidas
  async getAllUnreadNotifications(
    page: number = 1, 
    pageSize: number = 10
  ): Promise<{ notifications: Notification[], totalRecords: number }> {
    const response = await api.get<PaginatedResponse<Notification>>(`${BASE_URL}/unread`, { 
      params: { 
        page,
        pageSize
      } 
    });
    
    return {
      notifications: response.data.data,
      totalRecords: response.data.totalRecords,
    };
  },
  
  //recupera a quantidade de notificacoes nao lidas do chef
  async getUnreadNotificationsCount(chefId?: string): Promise<number> {
    const response = await api.get<number>(`${BASE_URL}/unread-count`, { params: { chefId } });
    return response.data;
  }
};