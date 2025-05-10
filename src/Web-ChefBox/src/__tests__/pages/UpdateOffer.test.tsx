import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { UpdateOfferDialog } from "@/pages/offers/components/updateOffer";
import { OfferProvider } from "@/context/OfferContext";
import { toast } from "sonner";

// Mock do contexto de ofertas
jest.mock("@/context/OfferContext", () => ({
  useOfferContext: () => ({
    updateSpecialOffer: jest.fn()
  }),
  OfferProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

// Mock do toast
jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn()
  }
}));

describe("UpdateOfferDialog", () => {
  const mockOnClose = jest.fn();
  const mockOfferId = "offer1";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renderiza o diálogo de atualização de oferta", () => {
    render(
      <OfferProvider>
        <UpdateOfferDialog 
          isOpen={true} 
          onClose={mockOnClose} 
          offerId={mockOfferId} 
        />
      </OfferProvider>
    );

    expect(screen.getByText("Editar Oferta")).toBeInTheDocument();
    expect(screen.getByText("Preço :")).toBeInTheDocument();
    expect(screen.getByText("Válido Até :")).toBeInTheDocument();
  });

  test("fecha o diálogo ao clicar em cancelar", () => {
    render(
      <OfferProvider>
        <UpdateOfferDialog 
          isOpen={true} 
          onClose={mockOnClose} 
          offerId={mockOfferId} 
        />
      </OfferProvider>
    );

    const cancelButton = screen.getByText("Cancelar");
    fireEvent.click(cancelButton);

    expect(mockOnClose).toHaveBeenCalled();
  });

  test("valida campos obrigatórios ao atualizar oferta", async () => {
    render(
      <OfferProvider>
        <UpdateOfferDialog 
          isOpen={true} 
          onClose={mockOnClose} 
          offerId={mockOfferId} 
        />
      </OfferProvider>
    );

    const saveButton = screen.getByText("Salvar Alterações");
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Por favor, insira um preço promocional válido.");
    });
  });
}); 