import { JSX, useEffect, useState } from "react";
import { useNotifications } from "@/context/NotificationContext";
import { IconBell } from "@tabler/icons-react";
import { Notification } from "@/types/notification";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import PaginationControls from "@/components/pagination.tsx";
import { formatDate } from "@/lib/utils";
import { useNavigate } from "react-router";
import { useOrdersContext } from "@/context/OrdersContext";

export default function Notifications() {
    
    const [activeTab, setActiveTab] = useState("unread");
    
    const [unreadPage, setUnreadPage] = useState(1);
    const [allPage, setAllPage] = useState(1);
    
    const itemsPerPage = 10;
    const { notifications, unreadNotifications, unreadCount, fetchNotifications, fetchUnreadNotifications, totalUnreadRecords, totalRecords, markAllNotificationsAsRead, markNotificationAsRead } = useNotifications();
    const { fetchOrderById } = useOrdersContext();
    const navigate = useNavigate();
    
    const totalUnreadPages = Math.ceil(totalUnreadRecords / itemsPerPage);
    const totalAllPages = Math.ceil(totalRecords / itemsPerPage);

    useEffect(() => {
        fetchNotifications(1, itemsPerPage);
        fetchUnreadNotifications(1, itemsPerPage);
    }, []);

    // Função para obter o título baseado no tipo
    const getNotificationTitle = (type: string): string => {
        switch (type) {
            case "NEW_ORDER":
                return "NOVO PEDIDO";
            default:
                return "NOVA NOTIFICAÇÃO";
        }
    };

    // Cabeçalhos da tabela
    const tableHeaders = [
      { text: 'STATUS', className: 'text-center' },
      'TIPO', 
      'MENSAGEM', 
      'DATA'
    ];
    
    // Functions para mudanca de pagina
    const handleUnreadPageChange = (page: number) => {
      fetchUnreadNotifications(page, itemsPerPage)
        .then(() => {
          setUnreadPage(page);
        })
        .catch(error => {
          console.error("Erro ao mudar de página:", error);
        });
    };

    const handleAllPageChange = (page: number) => {
      fetchNotifications(page, itemsPerPage)
        .then(() => {
          setAllPage(page);
        })
        .catch(error => {
          console.error("Erro ao mudar de página:", error);
        });
    };
    
    const getNotificationStatusIcon = (isRead: boolean): JSX.Element => {
      if (isRead) {
        return (
          <img 
            src="/src/assets/notificacao-lida.png" 
            alt="Notificação lida" 
            className="w-6 h-6 object-contain" 
            title="Notificação lida"
          />
        );
      } else {
        return (
          <img 
            src="/src/assets/notificacao-nova.png" 
            alt="Notificação não lida" 
            className="w-6 h-6 object-contain"
            title="Notificação não lida"
          />
        );
      }
    };
    
    const handleMarkAllAsRead = () => {
      markAllNotificationsAsRead()
          .then(() => {
              // Atualizar as listas após marcar como lidas
              fetchNotifications(allPage, itemsPerPage);
              fetchUnreadNotifications(unreadPage, itemsPerPage);
          })
          .catch(error => {
              console.error("Erro ao marcar notificações como lidas:", error);
          });
    };
    
    const handleNotificationClick = (notification: Notification) => {

      if (!notification.isRead) {
        markNotificationAsRead(notification.id)
            .then(() => {
                // Atualizar contadores de notificações não lidas
                fetchUnreadNotifications(unreadPage, itemsPerPage);
            })
            .catch(error => {
                console.error("Erro ao marcar notificação como lida:", error);
          });
    }
      
      if (notification.orderId) {        
          fetchOrderById(notification.orderId)
              .then(() => {
                  navigate(`/pedidos/detalhes`);
              })
              .catch(error => {
                  console.error("Erro ao buscar detalhes do pedido:", error);
              })
      }
    };

    const NotificationTable = ({ data, isEmpty, showMarkAllButton }: { data: Notification[], isEmpty: boolean, showMarkAllButton?: boolean }) => (
        <>
            {isEmpty ? (
                <div className="text-center py-12 text-gray-500">
                    <IconBell size={48} className="mx-auto mb-4 opacity-30" />
                    <p>Você não tem notificações{showMarkAllButton ? " não lidas" : ""}.</p>
                </div>
            ) : (
              <>
              {showMarkAllButton && (
                <div className="flex justify-end mb-4">
                    <Button 
                        onClick={handleMarkAllAsRead}
                        variant="outline"
                        className="flex items-center gap-2"
                    >
                        <img 
                            src="/src/assets/notificacao-lida.png" 
                            alt="Marcar como lida" 
                            className="w-4 h-4 object-contain" 
                        />
                        Marcar todas como lidas
                    </Button>
                </div>
              )}
              <Table>
                    <TableHeader>
                        <TableRow>
                            {tableHeaders.map((header) => (
                                <TableHead 
                                key={typeof header === 'string' ? header : header.text} 
                                className={`text-[var(--color-font-color-tertiary)] font-semibold ${typeof header === 'object' ? header.className : ''}`}
                              >
                                {typeof header === 'string' ? header : header.text}
                              </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((notification: Notification) => (
                            <TableRow 
                              key={notification.id} 
                              className={`${notification.isRead ? 'opacity-60' : ''} ${notification.orderId ? 'cursor-pointer hover:bg-gray-50' : ''}`}
                              onClick={() => notification.orderId && handleNotificationClick(notification)}
                            >
                                <TableCell className="text-center">
                                    <div className="flex justify-center">
                                        {getNotificationStatusIcon(notification.isRead)}
                                    </div>
                                </TableCell>
                                <TableCell className="py-5">
                                    <div className="flex items-center gap-2">
                                        <span>{getNotificationTitle(notification.type)}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{notification.message}</TableCell>
                                <TableCell>{formatDate(notification.createdAt.toString())}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </>
            )}
        </>
    );

    return (
        <div className="bg-white p-4 rounded-lg shadow-md m-12 border border-[var(--color-border-gray)]">
            <h1 className="text-2xl font-bold mb-6">Notificações</h1>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="unread" className="flex items-center justify-center gap-2">
                        Não Lidas
                        {unreadCount > 0 && (
                            <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-5 h-5 flex items-center justify-center">
                                {unreadCount}
                            </span>
                        )}
                    </TabsTrigger>
                    <TabsTrigger value="all">Todas</TabsTrigger>
                </TabsList>
                
                <TabsContent value="unread">
                    <NotificationTable 
                        data={unreadNotifications} 
                        isEmpty={unreadNotifications.length === 0} 
                        showMarkAllButton={true}
                    />
                    <PaginationControls 
                        currentPage={unreadPage} 
                        totalPages={totalUnreadPages} 
                        onPageChange={handleUnreadPageChange}
                    />
                </TabsContent>
                
                <TabsContent value="all">
                    <NotificationTable 
                        data={notifications} 
                        isEmpty={notifications.length === 0} 
                    />
                    <PaginationControls 
                        currentPage={allPage} 
                        totalPages={totalAllPages} 
                        onPageChange={handleAllPageChange}
                    />
                </TabsContent>
            </Tabs>
        </div>
    );
}
