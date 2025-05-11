import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { notificationService } from "@/lib/notificationService";
import { signalRService } from "@/lib/signalRService";
import { Notification } from "@/types/notification";
import { toast } from "sonner";
import { IconBell } from "@tabler/icons-react";
import { useOrdersContext } from "./OrdersContext";
import { useDashboard } from "./DashboardContext";
import { useNavigate } from "react-router";

interface NotificationsContextType {
  notifications: Notification[];
  unreadNotifications: Notification[];
  unreadCount: number;
  currentPage: number;
  totalRecords: number;
  totalUnreadRecords: number;
  fetchNotifications: (page?: number, pageSize?: number) => Promise<void>;
  fetchUnreadNotifications: (page?: number, pageSize?: number) => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  markAllNotificationsAsRead: () => Promise<void>;
  markNotificationAsRead: (notificationId: string) => Promise<void>;
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);

export const NotificationsProvider = ({ 
  children,
  userId 
}: { 
  children: ReactNode;
  userId: string;
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [unreadNotifications, setUnreadNotifications] = useState<Notification[]>([]);
  const [totalUnreadRecords, setTotalUnreadRecords] = useState<number>(0);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize] = useState<number>(10);
  const { fetchOrders, fetchOrderById } = useOrdersContext();
  const { refreshDashboard, refreshLatestOrders } = useDashboard();
  const navigate = useNavigate();
  


  useEffect(() => {
    if (userId) {
      // Conecta ao SignalR hub
      signalRService.init(userId).catch(error => {
        console.error("Falha ao inicializar SignalR:", error);
      });

      const handleNewNotification = (notification: Notification) => {
        // Adiciona a nova notificação ao estado
        setNotifications(prev => [notification, ...prev]);
        
        // Adiciona a contagem de notificações não lidas
        setUnreadCount(prev => prev + 1);
        
        // Exibe um toast para a notificação usando Sonner
        showNotificationToast(notification);

        // Atualiza a lista de pedidos após receber uma nova notificação
        fetchOrders(); 
        // Atualiza o dashboard após receber uma nova notificação
        refreshDashboard();
        // Atualiza os pedidos mais recentes
        refreshLatestOrders();
      };

      signalRService.onNotification(handleNewNotification);
      fetchUnreadCount();

      return () => {
        signalRService.removeListener(handleNewNotification);
        signalRService.disconnect().catch(error => {
          console.error("Erro ao desconectar do SignalR:", error);
        });
      };
    }
  }, [userId, pageSize]);

  const showNotificationToast = (notification: Notification) => {
    console.log("Exibindo notificação")
    toast(getNotificationTitle(notification.type), {
      description: notification.message,
      duration: 5000,
      icon: <IconBell className="text-red-500" />,
      action: {
        label: "Ver",
        onClick: () => {
          markNotificationAsRead(notification.id);
          fetchOrderById(notification.orderId);
          navigate(`/pedidos/detalhes`);
        },
      },
    });
  };

  // Retorna um título baseado no tipo de notificação
  //TODO: Mapear restante de tipos de notificações
  const getNotificationTitle = (type: string): string => {
    switch (type) {
      case "NEW_ORDER":
        return "Novo Pedido";
      default:
        return "Nova Notificação";
    }
  };

  // Busca as notificações com paginação
  const fetchNotifications = async (page: number = 1, pageSize: number = 10) => {
    try {
      const {notifications: fetchedNotifications, totalRecords} = await notificationService.getAllNotifications(page, pageSize);
      
      setTotalRecords(totalRecords)
      setNotifications(fetchedNotifications);
      
      setCurrentPage(page);
    } catch (error) {
      console.error("Erro ao buscar notificações:", error);
    }
  };
  
  const fetchUnreadNotifications = async (page: number = 1, pageSize: number = 10) => {
    try {
      const {notifications: fetchedNotifications, totalRecords} = await notificationService.getAllUnreadNotifications(page, pageSize);
    
      setTotalUnreadRecords(totalRecords);
      setUnreadNotifications(fetchedNotifications);
      
      setCurrentPage(page);
    } catch (error) {
      console.error("Erro ao buscar notificações:", error);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const count = await notificationService.getUnreadNotificationsCount(userId);
      setUnreadCount(count);
    } catch (error) {
      console.error("Erro ao buscar contagem de não lidas:", error);
    }
  };
  
  const markNotificationAsRead = async (notificationId: string) => {
    try {
      const response = await notificationService.markNotificationAsRead(notificationId);
      if (response.success) {
        setNotifications(prev => prev.filter(notification => notification.id !== notificationId));
        setUnreadCount(prev => prev - 1);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error("Erro ao marcar notificação como lida:", error);
    }
  };
  
  const markAllNotificationsAsRead = async () => {
    try {
      const response = await notificationService.markAllNotificationsAsRead();
      if (response.success) {
        setUnreadNotifications([]);
        setUnreadCount(0);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error("Erro ao marcar todas as notificações como lidas:", error);
    }
  }

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadNotifications,  
        unreadCount,
        currentPage,
        totalRecords,
        totalUnreadRecords,
        fetchNotifications,
        fetchUnreadNotifications,
        fetchUnreadCount,
        markAllNotificationsAsRead,
        markNotificationAsRead
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error("useNotifications deve ser usado dentro de um NotificationsProvider");
  }
  return context;
};