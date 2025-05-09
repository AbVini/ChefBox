import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { offerService } from "@/lib/offerService";
import { Dish, SpecialOffer, SpecialOfferDto, SpecialOfferUpdateDto } from "@/types/dish";
import { toast } from "sonner";
import { useNavigate } from "react-router";

interface OfferContextType {
  dishes: Dish[];
  fetchDishesWithOffers: () => Promise<void>;
  createSpecialOffer: (dishId: string, offer: SpecialOffer) => Promise<void>;
  updateSpecialOffer: (offerId: string, updatedOffer: SpecialOfferUpdateDto) => Promise<void>;
  deleteSpecialOffer: (offerId: string) => Promise<void>;
}

const OfferContext = createContext<OfferContextType | undefined>(undefined);

export const OfferProvider = ({ children }: { children: ReactNode }) => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const Navigate = useNavigate();

  const fetchDishesWithOffers = async () => {
    try {
      const fetchedDishes = await offerService.getAllSpecialOffers();
      setDishes(fetchedDishes);
    } catch {
      toast.error("Erro ao buscar pratos com ofertas");
    }
  };

  const createSpecialOffer = async (dishId: string, offer: SpecialOfferDto) => {
    try {
      await offerService.createSpecialOffer(dishId, offer);
      await fetchDishesWithOffers();
      toast.success("Oferta criada com sucesso!");
      Navigate("/ofertas");
    } catch(error: Error) {
      toast.error(error.response.data.message || "Erro ao criar oferta especial");
    }
  };

  const updateSpecialOffer = async (offerId: string, updatedOffer: SpecialOfferUpdateDto) => {
    try {
      await offerService.updateSpecialOffer(offerId, updatedOffer);
      await fetchDishesWithOffers();
      toast.success("Oferta especial atualizada com sucesso!");
    } catch (error: Error) {
      toast.error(error.response.data.message || "Erro ao atualizar oferta especial");
    }
  };

  const deleteSpecialOffer = async (offerId: string) => {
    try {
      await offerService.deleteSpecialOffer(offerId);
      await fetchDishesWithOffers();
      toast.success('Oferta excluída com sucesso!');
    } catch (error: Error) {
      toast.error(error.response.data.message || "Erro ao excluir oferta especial");
    }
  };

  useEffect(() => {
    fetchDishesWithOffers();
  }, []);

  return (
    <OfferContext.Provider
      value={{
        dishes,
        fetchDishesWithOffers,
        createSpecialOffer,
        updateSpecialOffer,
        deleteSpecialOffer,
      }}
    >
      {children}
    </OfferContext.Provider>
  );
};

export const useOfferContext = () => {
  const context = useContext(OfferContext);
  if (!context) {
    throw new Error("useOfferContext deve ser usado dentro de um OfferProvider");
  }
  return context;
};