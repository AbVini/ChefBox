import React, { createContext, useContext, useState, ReactNode } from "react";
import { Dish } from "@/types/dish";
import api from "@/lib/api";
import { toast } from "sonner";

interface DishesContextType {
  dishes: Dish[];
  selectedDish: Dish | null;
  setSelectedDish: (dish: Dish | null) => void;
  fetchDishes: () => Promise<void>;
  fetchDishById: (dishId: string) => Promise<void>;
  updateDish: (dishId: string, updatedDish: Partial<Dish>) => Promise<void>;
  createDish: (
    dish: Omit<Dish, "id" | "createdAt" | "updatedAt">,
  ) => Promise<void>;
  deleteDish: (dishId: string) => Promise<void>;
}

const DishesContext = createContext<DishesContextType | undefined>(undefined);

export const DishesProvider = ({ children }: { children: ReactNode }) => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const fetchDishes = async () => {
    try {
      const response = await api.get<Dish[]>("/dish");
      setDishes(response.data);
    } catch (error) {
      toast.error("Erro ao buscar pratos:");
      throw error;
    }
  };

  const fetchDishById = async (dishId: string) => {
    try {
      const response = await api.get<Dish>(`/dish/${dishId}`);
      setSelectedDish(response.data);
    } catch (error) {
      console.error("Erro ao buscar prato:", error);
      throw error;
    }
  };

  const updateDish = async (dishId: string, updatedDish: Partial<Dish>) => {
    try {
      const response = await api.put<Dish>(`/dish/${dishId}`, updatedDish);
      setDishes((prevDishes) =>
        prevDishes.map((dish) => (dish.id === dishId ? response.data : dish)),
      );
      if (selectedDish?.id === dishId) {
        setSelectedDish(response.data);
      }
    } catch (error) {
      console.error("Erro ao atualizar prato:", error);
      throw error;
    }
  };

  const createDish = async (
    dish: Omit<Dish, "id" | "createdAt" | "updatedAt">,
  ) => {
    try {
      const response = await api.post<Dish>("/dish", dish);
      setDishes((prevDishes) => [...prevDishes, response.data]);
    } catch (error) {
      console.error("Erro ao criar prato:", error);
      throw error;
    }
  };

  const deleteDish = async (dishId: string) => {
    try {
      await api.delete(`/dish/${dishId}`);
      setDishes((prevDishes) =>
        prevDishes.filter((dish) => dish.id !== dishId),
      );
      if (selectedDish?.id === dishId) {
        setSelectedDish(null);
      }
    } catch (error) {
      console.error("Erro ao deletar prato:", error);
      throw error;
    }
  };

  return (
    <DishesContext.Provider
      value={{
        dishes,
        selectedDish,
        setSelectedDish,
        fetchDishes,
        fetchDishById,
        updateDish,
        createDish,
        deleteDish,
      }}
    >
      {children}
    </DishesContext.Provider>
  );
};

export const useDishesContext = () => {
  const context = useContext(DishesContext);
  if (!context) {
    throw new Error(
      "useDishesContext deve ser usado dentro de um DishesProvider",
    );
  }
  return context;
};

