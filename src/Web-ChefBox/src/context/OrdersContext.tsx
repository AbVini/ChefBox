import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { orderService } from "@/lib/orderService";
import { Order, OrderStatus } from "@/types/order";

interface OrdersContextType {
  orders: Order[];
  selectedOrder: Order | null;
  fetchOrders: (customerId?: string, status?: OrderStatus) => Promise<void>;
  fetchOrderById: (orderId: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<Order>;
  deleteOrder: (orderId: string) => Promise<void>;
  setSelectedOrder: (order: Order | null) => void;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Buscar todos os pedidos
  const fetchOrders = async (customerId?: string, status?: OrderStatus) => {
    try {
      const fetchedOrders = await orderService.getAllOrders(customerId, status);
      setOrders(fetchedOrders);
    } catch (error) {
      console.error("Erro ao buscar pedidos:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Buscar um pedido pelo ID
  const fetchOrderById = async (orderId: string) => {
    try {
      const order = await orderService.getOrderById(orderId);
      setSelectedOrder(order);
    } catch (error) {
      console.error("Erro ao buscar pedido:", error);
    }
  };

  // Atualizar o status de um pedido
  const updateOrderStatus = async (orderId: string, status: OrderStatus): Promise<Order> => {
    try {
      const updatedOrder = await orderService.updateOrderStatus(orderId, status);
      setOrders((prevOrders) =>
        prevOrders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order))
      );
      return updatedOrder;
    } catch (error) {
      console.error("Erro ao atualizar status do pedido:", error);
      throw error;
    }
  };

  // Deletar um pedido
  const deleteOrder = async (orderId: string) => {
    try {
      await orderService.deleteOrder(orderId);
      setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
    } catch (error) {
      console.error("Erro ao deletar pedido:", error);
    }
  };

  return (
    <OrdersContext.Provider
      value={{
        orders,
        selectedOrder,
        fetchOrders,
        fetchOrderById,
        updateOrderStatus,
        deleteOrder,
        setSelectedOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrdersContext = () => {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error("useOrdersContext must be used within an OrdersProvider");
  }
  return context;
};