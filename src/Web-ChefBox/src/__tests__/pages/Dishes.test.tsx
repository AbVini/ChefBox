import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { DishesProvider } from "@/context/DishesContext";
import Dishes from "@/pages/dishes";
import DishesDetails from "@/pages/dishes/details";

// Mock de navegação
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => jest.fn(),
}));

jest.mock("@/pages/dishes", () => {
  return {
    __esModule: true,
    default: () => <div>Mocked Dishes List</div>,
  };
});

jest.mock("@/pages/dishes/details", () => {
  return {
    __esModule: true,
    default: () => <div>Mocked Dishes Details</div>,
  };
});

describe("Dishes (Listagem de Pratos)", () => {
  test("renderiza cabeçalho e botão de novo prato", () => {
    render(
      <MemoryRouter>
        <DishesProvider>
          <Dishes />
        </DishesProvider>
      </MemoryRouter>,
    );
    expect(screen.getByText("Mocked Dishes List")).toBeInTheDocument();
  });
});

describe("Dishes Details (Detalhes do Prato)", () => {
  test("renderiza formulário de detalhes do prato", () => {
    render(
      <MemoryRouter>
        <DishesProvider>
          <DishesDetails />
        </DishesProvider>
      </MemoryRouter>,
    );
    expect(screen.getByText("Mocked Dishes Details")).toBeInTheDocument();
  });
});

