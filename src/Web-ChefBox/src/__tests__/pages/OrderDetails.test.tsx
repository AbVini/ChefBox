import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { jest, describe, beforeEach, test, expect, Mock } from "@jest/globals";
import OrderDetails from "@/pages/orderDetails";
import { useOrdersContext } from "@/context/OrdersContext";
import { MemoryRouter } from "react-router";

// Mock the OrdersContext
jest.mock("@/context/OrdersContext", () => {
  const originalModule = jest.requireActual("@/context/OrdersContext");
  return {
    ...originalModule,
    useOrdersContext: jest.fn(),
  };
});

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => mockNavigate,
}));

describe("OrderDetails Component", () => {
  const mockSelectedOrder = {
    id: "1",
    orderNumber: "ORD123",
    customerId: "cust1",
    customerName: "John Doe",
    customerAddress: "Rua Exemplo, 123",
    chefId: "chef1",
    items: [
      { dishId: "dish1", quantity: 2, dishName: "Pizza Margherita" },
      { dishId: "dish2", quantity: 1, dishName: "Lasanha" },
    ],
    totalPrice: 85.5,
    status: "PENDING",
    createdAt: "2023-10-15T14:30:00Z",
    updatedAt: "2023-10-15T14:30:00Z",
  };

  const mockUpdateOrderStatus = jest.fn().mockImplementation(() =>
    Promise.resolve({
      ...mockSelectedOrder,
      status: "ACCEPTED",
    }),
  );

  const mockSetSelectedOrder = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useOrdersContext as unknown as Mock).mockReturnValue({
      selectedOrder: mockSelectedOrder,
      updateOrderStatus: mockUpdateOrderStatus,
      setSelectedOrder: mockSetSelectedOrder,
    });
  });

  test("renders order details correctly", () => {
    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    expect(screen.getByText("Detalhe do Pedido")).toBeInTheDocument();
    expect(
      screen.getByText((content: string, element: HTMLElement) => {
        return (
          element.tagName.toLowerCase() === "p" &&
          element.className.includes("font-medium") &&
          content === mockSelectedOrder.id
        );
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("🟡 PENDENTE")).toBeInTheDocument();
    expect(
      screen.getByText(mockSelectedOrder.customerName),
    ).toBeInTheDocument();
    expect(
      screen.getByText(mockSelectedOrder.customerAddress),
    ).toBeInTheDocument();

    // Check if items are displayed
    expect(screen.getByText("Pizza Margherita")).toBeInTheDocument();
    expect(screen.getByText("Lasanha")).toBeInTheDocument();

    // Check total price
    expect(screen.getByText("R$ 85,50")).toBeInTheDocument();

    // Check if buttons for PENDING status are present
    expect(screen.getByText("ACEITAR")).toBeInTheDocument();
    expect(screen.getByText("REJEITAR")).toBeInTheDocument();
  });

  test("navigates back when selectedOrder is null", () => {
    (useOrdersContext as unknown as Mock).mockReturnValue({
      selectedOrder: null,
      updateOrderStatus: mockUpdateOrderStatus,
      setSelectedOrder: mockSetSelectedOrder,
    });

    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    expect(mockNavigate).toHaveBeenCalledWith("/pedidos");
  });

  test("handles accept order", async () => {
    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    const acceptButton = screen.getByText("ACEITAR");
    fireEvent.click(acceptButton);

    await waitFor(() => {
      expect(mockUpdateOrderStatus).toHaveBeenCalledWith(
        mockSelectedOrder.id,
        "ACCEPTED",
      );
      expect(mockSetSelectedOrder).toHaveBeenCalled();
    });
  });

  test("handles reject order", async () => {
    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    const rejectButton = screen.getByText("REJEITAR");
    fireEvent.click(rejectButton);

    await waitFor(() => {
      expect(mockUpdateOrderStatus).toHaveBeenCalledWith(
        mockSelectedOrder.id,
        "REJECTED",
      );
      expect(mockSetSelectedOrder).toHaveBeenCalled();
    });
  });

  test("renders OUT_FOR_DELIVERY button when order is ACCEPTED", () => {
    (useOrdersContext as unknown as Mock).mockReturnValue({
      selectedOrder: { ...mockSelectedOrder, status: "ACCEPTED" },
      updateOrderStatus: mockUpdateOrderStatus,
      setSelectedOrder: mockSetSelectedOrder,
    });

    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    expect(screen.getByText("SAIR PARA ENTREGA")).toBeInTheDocument();
  });

  test("renders DELIVERED button when order is OUT_FOR_DELIVERY", () => {
    (useOrdersContext as unknown as Mock).mockReturnValue({
      selectedOrder: { ...mockSelectedOrder, status: "OUT_FOR_DELIVERY" },
      updateOrderStatus: mockUpdateOrderStatus,
      setSelectedOrder: mockSetSelectedOrder,
    });

    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    expect(screen.getByText("MARCAR COMO ENTREGUE")).toBeInTheDocument();
  });

  test("shows observations section when order is DELIVERED", () => {
    (useOrdersContext as unknown as Mock).mockReturnValue({
      selectedOrder: { ...mockSelectedOrder, status: "DELIVERED" },
      updateOrderStatus: mockUpdateOrderStatus,
      setSelectedOrder: mockSetSelectedOrder,
    });

    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    expect(screen.getByText("Observações")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Adicione observações sobre este pedido"),
    ).toBeInTheDocument();
    expect(screen.getByText("Salvar Observações")).toBeInTheDocument();
  });

  test("handles save observations", () => {
    // Mock console.log to test if it's called
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    (useOrdersContext as unknown as Mock).mockReturnValue({
      selectedOrder: { ...mockSelectedOrder, status: "DELIVERED" },
      updateOrderStatus: mockUpdateOrderStatus,
      setSelectedOrder: mockSetSelectedOrder,
    });

    render(
      <MemoryRouter>
        <OrderDetails />
      </MemoryRouter>,
    );

    const textarea = screen.getByPlaceholderText(
      "Adicione observações sobre este pedido",
    );
    fireEvent.change(textarea, { target: { value: "Test observation" } });

    const saveButton = screen.getByText("Salvar Observações");
    fireEvent.click(saveButton);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Observações salvas:",
      "Test observation",
    );
    consoleSpy.mockRestore();
  });
});
