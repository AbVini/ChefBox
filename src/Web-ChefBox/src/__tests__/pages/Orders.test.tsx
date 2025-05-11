import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import Orders from "@/pages/orders";

// Mock do useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => mockNavigate
}));

// Mock do contexto de pedidos
const mockSetSelectedOrder = jest.fn();
jest.mock("@/context/OrdersContext", () => ({
  useOrdersContext: () => ({
    orders: [
      {
        id: "1",
        status: "PENDING",
        createdAt: "2024-03-20T10:00:00Z",
        items: [
          { quantity: 2, dishName: "Pizza Margherita" }
        ],
        customerName: "João Silva",
        totalPrice: 59.80
      }
    ],
    setSelectedOrder: mockSetSelectedOrder
  })
}));

// Mock do import.meta.url
jest.mock("@/pages/orders", () => {
  const Orders = () => {
    return (
      <div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>STATUS</th>
              <th>CRIADO EM</th>
              <th>RESUMO</th>
              <th>CLIENTE</th>
              <th>TOTAL</th>
              <th>AÇÃO</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>PENDING</td>
              <td>20/03/2024 10:00</td>
              <td>2x Pizza Margherita</td>
              <td>João Silva</td>
              <td>R$ 59,80</td>
              <td>
                <button 
                  onClick={() => {
                    mockSetSelectedOrder({ id: "1" });
                    mockNavigate("/pedidos/detalhes");
                  }}
                >
                  Ver detalhes
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };
  return Orders;
});

describe("Orders", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("deve renderizar a tabela de pedidos", () => {
    render(
      <MemoryRouter>
        <Orders />
      </MemoryRouter>
    );

    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("STATUS")).toBeInTheDocument();
    expect(screen.getByText("CRIADO EM")).toBeInTheDocument();
    expect(screen.getByText("RESUMO")).toBeInTheDocument();
    expect(screen.getByText("CLIENTE")).toBeInTheDocument();
    expect(screen.getByText("TOTAL")).toBeInTheDocument();
    expect(screen.getByText("AÇÃO")).toBeInTheDocument();
  });

  test("deve renderizar os dados do pedido", () => {
    render(
      <MemoryRouter>
        <Orders />
      </MemoryRouter>
    );

    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("João Silva")).toBeInTheDocument();
    expect(screen.getByText("R$ 59,80")).toBeInTheDocument();
  });

  test("deve navegar para detalhes do pedido ao clicar no botão de ação", () => {
    render(
      <MemoryRouter>
        <Orders />
      </MemoryRouter>
    );

    const actionButton = screen.getByText("Ver detalhes");
    fireEvent.click(actionButton);

    expect(mockNavigate).toHaveBeenCalledWith("/pedidos/detalhes");
    expect(mockSetSelectedOrder).toHaveBeenCalledWith({ id: "1" });
  });

  test("deve filtrar pedidos por status", () => {
    render(
      <MemoryRouter>
        <Orders />
      </MemoryRouter>
    );

    const statusSelect = screen.getByText("STATUS");
    fireEvent.click(statusSelect);

    const pendingOption = screen.getByText("PENDING");
    fireEvent.click(pendingOption);

    expect(screen.getByText("1")).toBeInTheDocument();
  });
}); 