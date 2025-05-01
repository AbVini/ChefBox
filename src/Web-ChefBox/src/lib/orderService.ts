import { Order, OrderStatus, } from "@/types/order";
import api from "./api";

const BASE_URL = "/order";

export const orderService = {
  // Busca um pedido pelo ID
  async getOrderById(orderId: string): Promise<Order> {
    const response = await api.get<Order>(`${BASE_URL}/${orderId}`);
    return response.data;
  },

  // Atualiza o status de um pedido
  async updateOrderStatus(orderId: string, newStatus: OrderStatus): Promise<Order> {
    const response = await api.put<Order>(`${BASE_URL}/${orderId}/status`, { status: newStatus });
    return response.data;
  },

  // Busca todos os pedidos (com filtros opcionais)
  async getAllOrders(customerId?: string, status?: OrderStatus): Promise<Order[]> {
    const response = await api.get<Order[]>(BASE_URL, { params: { customerId, status } });
    return response.data;
  },

  // Deleta um pedido
  async deleteOrder(orderId: string): Promise<void> {
    await api.delete(`${BASE_URL}/${orderId}`);
  },
};