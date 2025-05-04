import { Notification } from "@/types/notification";
import api from "./api";

const BASE_URL = "/notification";

export const notificationService = {

  // Recupera as notificacoes do chef
  async getAllNotifications(
    page: number = 1, 
    pageSize: number = 10, 
    chefId?: string
  ): Promise<Notification[]> {
    const response = await api.get<Notification[]>(BASE_URL, { 
      params: { 
        page,
        pageSize,
        chefId 
      } 
    });
    return response.data;
  },
  //recupera a quantidade de notificacoes nao lidas do chef
  async getUnreadNotificationsCount(chefId?: string): Promise<number> {
    const response = await api.get<number>(`${BASE_URL}/unread-count`, { params: { chefId } });
    return response.data;
  }
};