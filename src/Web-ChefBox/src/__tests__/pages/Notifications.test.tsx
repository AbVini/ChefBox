import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { NotificationsProvider } from "@/context/NotificationContext";

// Mock de navegação
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => jest.fn(),
}));

jest.mock("@/lib/notificationService", () => ({
  notificationService: {
    getAllNotifications: jest.fn().mockResolvedValue({ notifications: [], totalRecords: 0 }),
    getAllUnreadNotifications: jest.fn().mockResolvedValue({ notifications: [], totalRecords: 0 }),
    getUnreadNotificationsCount: jest.fn().mockResolvedValue(0),
    markNotificationAsRead: jest.fn().mockResolvedValue({ success: true }),
    markAllNotificationsAsRead: jest.fn().mockResolvedValue({ success: true, count: 0 }),
  },
}));

jest.mock("@/lib/signalRService", () => ({
  signalRService: {
    init: jest.fn().mockResolvedValue({}),
    onNotification: jest.fn(),
    removeListener: jest.fn(),
    disconnect: jest.fn().mockResolvedValue({}),
  },
}));

// Mock do context de pedidos
jest.mock("@/context/OrdersContext", () => ({
  useOrdersContext: () => ({
    fetchOrders: jest.fn(),
    fetchOrderById: jest.fn().mockResolvedValue({}),
  }),
}));

const TestComponent = () => <div>Notification Context Test Component</div>;

describe("NotificationContext", () => {
  test("renderiza componentes filhos corretamente", () => {
    render(
      <MemoryRouter>
        <NotificationsProvider userId="test-user-id">
          <TestComponent />
        </NotificationsProvider>
      </MemoryRouter>
    );
    
    expect(screen.getByText("Notification Context Test Component")).toBeInTheDocument();
  });
});