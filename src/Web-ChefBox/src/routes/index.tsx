import { Routes, Route, Navigate, useLocation } from "react-router";
import Dashboard from "@/pages/dashboard";
import DashboardLayout from "@/components/layouts/dashboard";
import { OrdersProvider } from "@/context/OrdersContext";
import { DishesProvider } from "@/context/DishesContext";
import OrderDetails from "@/pages/orderDetails";
import Orders from "@/pages/orders";
import Dishes from "@/pages/dishes";
import DishDetails from "@/pages/dishes/details";
import { NotificationsProvider } from "@/context/NotificationContext";
import { useAuthContext } from "@/context/AuthContext";
import Login from "@/pages/login";
import Register from "@/pages/register";
import RecoverPassword from "@/pages/recover-password";
import Notifications from "@/pages/notifications";
import { SchedulesComponent } from "@/pages/schedules";
import Offers from "@/pages/offers";
import { OfferProvider } from "@/context/OfferContext";
import { Toaster } from "@/components/ui/sonner";
import Profile from "@/pages/profile";
import { ChefReviewsComponent } from "@/pages/reviews";
import CreateOffer from "@/pages/offers/create";
import DishList from "@/pages/offers/dishList";
import PaymentInfo from "@/pages/paymentInfo";
import { PaymentProvider } from "@/context/PaymentContext";
import { DashboardProvider } from "@/context/DashboardContext";

export function AppRoutes() {
  const { isAuth, user } = useAuthContext();
  const location = useLocation();

  return (
    <>
      <Toaster richColors position="top-right" />
      {location && isAuth ? (
        <OrdersProvider>
          <DashboardProvider>
          <NotificationsProvider userId={user.id || ""}>
            <DishesProvider>
              <OfferProvider>
                <PaymentProvider>
                  <DashboardLayout>
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/pedidos" element={<Orders />} />
                      <Route path="/pedidos/detalhes" element={<OrderDetails />} />
                      <Route path="/pratos" element={<Dishes />} />
                      <Route path="/cronograma" element={<SchedulesComponent />} />
                      <Route path="/pratos/detalhes" element={<DishDetails />} />
                      <Route
                        path="/pratos/detalhes/:dishId"
                        element={<DishDetails />}
                      />
                      <Route path="/notificacoes" element={<Notifications />} />
                      <Route path="/pagamento" element={<PaymentInfo />} />
                      <Route path="/ofertas" element={<Offers />} />
                      <Route path="/avaliacoes" element={<ChefReviewsComponent />} />
                      <Route path="/ofertas/pratos" element={<DishList />} />
                      <Route path="/ofertas/create" element={<CreateOffer />} />
                      <Route path="/perfil" element={<Profile />} />
                      <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                  </DashboardLayout>
                </PaymentProvider>
              </OfferProvider>
            </DishesProvider>
          </NotificationsProvider>
          </DashboardProvider>
        </OrdersProvider>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/recover-password" element={<RecoverPassword />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </>
  );
}