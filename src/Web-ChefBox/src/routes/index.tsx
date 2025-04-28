import Page from "@/app/dashboard/page";
import { Routes, Route } from "react-router";

export function AppRoutes() {
return (
  <Routes>
    <Route path="/" element={<Page />} />
  </Routes>
);
}