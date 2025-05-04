import DashboardPage from "@/app/dashboard/page";
import DashboardLayout from "@/components/layouts/dashboard";
import { OrdersProvider } from "@/context/OrdersContext";
import { DishesProvider } from "@/context/DishesContext";
import OrderDetails from "@/pages/orderDetails";
import Orders from "@/pages/orders";
import Dishes from "@/pages/dishes";
import { SchedulesComponent } from "@/pages/schedules/index";
import DishDetails from "@/pages/dishes/details";
import { Routes, Route } from "react-router";

export function AppRoutes() {
  return (
    <OrdersProvider>
      <DishesProvider>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/pedidos" element={<Orders />} />
            <Route path="/pedidos/detalhes" element={<OrderDetails />} />
            <Route path="/pratos" element={<Dishes />} />
            <Route path="/cronograma" element={<SchedulesComponent />} />
            <Route path="/pratos/detalhes/:dishId" element={<DishDetails />} />
          </Routes>
        </DashboardLayout>
      </DishesProvider>
    </OrdersProvider>
  );
}
