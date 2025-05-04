import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { notificationService } from "@/lib/notificationService";
import { signalRService } from "@/lib/signalRService";
import { Notification } from "@/types/notification";
import { toast } from "sonner";
import { IconBell } from "@tabler/icons-react";

interface NotificationsContextType {
  notifications: Notification[];
  unreadCount: number;
  currentPage: number;
  fetchNotifications: (page?: number, pageSize?: number) => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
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
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize] = useState<number>(10);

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
          //TODO: pode ser feito um redirecionamento dependendo do tipo de notificacao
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
      const fetchedNotifications = await notificationService.getAllNotifications(page, pageSize, userId);
      
      if (page === 1) {
        setNotifications(fetchedNotifications);
      } else {
        setNotifications(prev => [...prev, ...fetchedNotifications]);
      }
      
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

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        currentPage,
        fetchNotifications,
        fetchUnreadCount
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