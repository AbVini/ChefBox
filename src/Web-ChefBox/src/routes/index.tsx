import { Routes, Route } from "react-router";
import { Toaster } from "sonner";
import DashboardPage from "@/app/dashboard/page";
import DashboardLayout from "@/components/layouts/dashboard";
import { OrdersProvider } from "@/context/OrdersContext";
import { DishesProvider } from "@/context/DishesContext";
import { NotificationsProvider } from "@/context/NotificationContext";
import OrderDetails from "@/pages/orderDetails";
import Orders from "@/pages/orders";
import Dishes from "@/pages/dishes";
import DishDetails from "@/pages/dishes/details";
import { SchedulesComponent } from "@/pages/schedules";
import { ChefReviewsComponent } from "@/pages/reviews";

export function AppRoutes() {
  {
    /* TODO: modificar abaixo para usar o id do usuario logado */
  }
  const userId = "67e44f09505fdc8595ba1631";

  return (
    <>
      <Toaster richColors position="top-right" />
      <NotificationsProvider userId={userId || ""}>
        <OrdersProvider>
          <DishesProvider>
            <DashboardLayout>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/pedidos" element={<Orders />} />
                <Route path="/pedidos/detalhes" element={<OrderDetails />} />
                <Route path="/pratos" element={<Dishes />} />
                <Route path="/cronograma" element={<SchedulesComponent />} />
                <Route
                  path="/pratos/detalhes/:dishId"
                  element={<DishDetails />}
                />
                <Route path="/avaliacoes" element={<ChefReviewsComponent />} />
              </Routes>
            </DashboardLayout>
          </DishesProvider>
        </OrdersProvider>
      </NotificationsProvider>
    </>
  );
}
