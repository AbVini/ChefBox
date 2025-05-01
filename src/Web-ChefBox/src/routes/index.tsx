import DashboardPage from "@/app/dashboard/page";
import DashboardLayout from "@/components/layouts/dashboard";
import { OrdersProvider } from "@/context/OrdersContext";
import OrderDetails from "@/pages/orderDetails";
import Orders from "@/pages/orders";
import { Routes, Route } from "react-router";

export function AppRoutes() {
  return (
    <OrdersProvider>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/pedidos" element={<Orders />} />
          <Route path="/pedidos/detalhes" element={<OrderDetails />} /> 

        </Routes>
      </DashboardLayout>
    </OrdersProvider>
  );
}
