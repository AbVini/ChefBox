import { useEffect } from "react";
import { Order } from "@/types/order";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel,CarouselContent,CarouselItem } from "@/components/ui/carousel";
import { formatDate } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router";
import { renderStatusIcon } from "@/utils/status-config";
import { useOrdersContext } from "@/context/OrdersContext";
import { useDashboard } from "@/context/DashboardContext";

export const LatestOrdersSection = () => {
  const { setSelectedOrder } = useOrdersContext();
  const { latestOrders, ordersLoading, refreshLatestOrders } = useDashboard();
  const navigate = useNavigate();

  useEffect(() => {
    refreshLatestOrders();
  }, []);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const getOrderItemsText = (order: Order) => {
    if (!order.items || order.items.length === 0) return "";
    const maxLength = 20;
    
    let dishName = order.items[0].dishName;
    if (dishName.length > maxLength) {
      dishName = dishName.substring(0, maxLength) + "...";
    }
    
    const firstItem = `${order.items[0].quantity}x ${dishName}`;
    if (order.items.length === 1) return firstItem;
    return `${firstItem} +${order.items.length - 1}`;
  };

  if (ordersLoading) {
    return (
      <Card className="w-full">
        <CardContent className="flex justify-center items-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (!latestOrders || latestOrders.length === 0) {
    return (
      <Card className="w-full">
        <CardContent className="flex justify-center items-center py-8 text-muted-foreground">
          Nenhum pedido recente encontrado
        </CardContent>
      </Card>
    );
  }

  return (
    <>
    <Carousel>
      <CarouselContent>
        {latestOrders.map((order) => (
          <CarouselItem key={order.id} className="md:basis-1/2 lg:basis-1/3">
            <Card className="w-full bg-[#F7F7F7]">
              <CardContent className="text-[#434343] flex flex-col gap-4 p-4">
                <section className="relative flex flex-col">
                {renderStatusIcon(order.status)}
                  <h4 className="text-lg font-bold">#{order.orderNumber}</h4>
                  <p>{getOrderItemsText(order)}</p>
                </section>
                <section className="flex justify-between items-center">
                  <section>
                    <h5 className="font-bold">{formatPrice(order.totalPrice)}</h5>
                    <p className="text-xs">{formatDate(order.createdAt)}</p>
                  </section>
                  <section>
                    <Button 
                      size="sm"
                      onClick={() => {
                        setSelectedOrder(order);
                        navigate(`/pedidos/detalhes`);
                      }}
                    >
                      <img
                        src={new URL("../assets/go-to.png", import.meta.url).href}
                        className="w-4"
                        alt="Ver pedido"
                      />
                    </Button>
                  </section>
                </section>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
    
    <div className="flex justify-end mt-4">
        <Button 
          variant="link" 
          className="text-[#666] font-medium"
          onClick={() => navigate("/pedidos")}
        >
          Visualizar todos pedidos →
        </Button>
      </div>
    </>
  );
};