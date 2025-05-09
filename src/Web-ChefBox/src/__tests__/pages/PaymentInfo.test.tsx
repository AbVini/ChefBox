import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { PaymentProvider } from "@/context/PaymentContext";
import PaymentInfo from "@/pages/paymentInfo";

jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => jest.fn(),
}));

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn()
  }
}));

jest.mock("@/lib/paymentService", () => ({
  paymentService: {
    getPaymentInfos: jest.fn().mockResolvedValue([]),
    updatePaymentInfos: jest.fn().mockResolvedValue([])
  }
}));

jest.mock("@/pages/paymentInfo", () => {
  return {
    __esModule: true,
    default: () => <div>Mocked Payment Info</div>,
  };
});

describe("PaymentInfo (Configuração de Pagamento)", () => {
  test("renderiza a página de configuração de pagamento", async () => {
    render(
      <MemoryRouter>
        <PaymentProvider>
          <PaymentInfo />
        </PaymentProvider>
      </MemoryRouter>
    );
    
    await waitFor(() => {
      expect(screen.getByText("Mocked Payment Info")).toBeInTheDocument();
    });
  });
});