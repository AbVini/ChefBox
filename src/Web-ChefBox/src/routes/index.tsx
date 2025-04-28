import DashboardPage from "@/app/dashboard/page";
import DashboardLayout from "@/components/layouts/dashboard";
import { Routes, Route } from "react-router";

export function AppRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
      </Routes>
    </DashboardLayout>
  );
}
