import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { offerService } from "@/lib/offerService";
import { Dish, SpecialOffer, SpecialOfferDto, SpecialOfferUpdateDto } from "@/types/dish";
import { toast } from "sonner";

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

  const fetchDishesWithOffers = async () => {
    try {
      const fetchedDishes = await offerService.getAllSpecialOffers();
      setDishes(fetchedDishes);
    } catch (error) {
      console.error("Erro ao buscar pratos com ofertas:", error);
    }
  };

  const createSpecialOffer = async (dishId: string, offer: SpecialOfferDto) => {
    try {
      await offerService.createSpecialOffer(dishId, offer);
      await fetchDishesWithOffers();
    } catch (error) {
      console.error("Erro ao criar oferta especial:", error);
    }
  };

  const updateSpecialOffer = async (offerId: string, updatedOffer: SpecialOfferUpdateDto) => {
    try {
      await offerService.updateSpecialOffer(offerId, updatedOffer);
      await fetchDishesWithOffers();
    } catch (error) {
      console.error("Erro ao atualizar oferta especial:", error);
    }
  };

  const deleteSpecialOffer = async (offerId: string) => {
    try {
      await offerService.deleteSpecialOffer(offerId);
      await fetchDishesWithOffers();
      toast.success('Oferta excluída com sucesso!');
    } catch{
      toast.error('Ops! Houve um erro ao excluir oferta');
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