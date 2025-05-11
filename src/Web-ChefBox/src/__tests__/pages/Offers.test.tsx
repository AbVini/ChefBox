import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import Offers from "@/pages/offers";

// Mock dos componentes que usam import.meta.url
jest.mock("@/pages/offers/components/data-table", () => ({
  DataTable: () => <div>DataTable Mock</div>
}));

jest.mock("@/pages/offers/components/columns", () => ({
  columns: []
}));

// Mock do contexto de ofertas
jest.mock("@/context/OfferContext", () => ({
  useOfferContext: () => ({
    dishes: [
      {
        id: "1",
        name: "Pizza Margherita",
        foodType: "ITALIAN",
        specialOffer: {
          id: "offer1",
          newPrice: 29.90,
          expiresAt: "2024-12-31T23:59:59Z"
        }
      }
    ]
  })
}));

describe("Offers", () => {
  test("renderiza a lista de ofertas", () => {
    render(
      <MemoryRouter>
        <Offers />
      </MemoryRouter>
    );

    expect(screen.getByText("Nova oferta")).toBeInTheDocument();
    expect(screen.getByText("DataTable Mock")).toBeInTheDocument();
  });
}); 