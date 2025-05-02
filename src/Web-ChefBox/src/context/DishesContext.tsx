import React, { createContext, useContext, useState, ReactNode } from "react";
import { Dish } from "@/types/dish";
import dishesData from "@/pages/dishes/dishes.json";

interface DishesContextType {
  dishes: Dish[];
  selectedDish: Dish | null;
  setSelectedDish: (dish: Dish | null) => void;
  fetchDishes: () => Promise<void>;
  fetchDishById: (dishId: string) => Promise<void>;
  updateDish: (dishId: string, updatedDish: Partial<Dish>) => Promise<void>;
  createDish: (dish: Dish) => Promise<void>;
  deleteDish: (dishId: string) => Promise<void>;
}

const DishesContext = createContext<DishesContextType | undefined>(undefined);

export const DishesProvider = ({ children }: { children: ReactNode }) => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const fetchDishes = async () => {
    try {
      setDishes(dishesData);
    } catch (error) {
      console.error("Erro ao buscar pratos:", error);
    }
  };

  const fetchDishById = async (dishId: string) => {
    try {
      const dish = dishesData.find((d: Dish) => d.id === dishId);
      setSelectedDish(dish || null);
    } catch (error) {
      console.error("Erro ao buscar prato:", error);
    }
  };

  const updateDish = async (dishId: string, updatedDish: Partial<Dish>) => {
    try {
      setDishes((prevDishes) =>
        prevDishes.map((dish) =>
          dish.id === dishId ? { ...dish, ...updatedDish } : dish,
        ),
      );
    } catch (error) {
      console.error("Erro ao atualizar prato:", error);
    }
  };

  const createDish = async (dish: Dish) => {
    try {
      const newDish = {
        ...dish,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setDishes((prevDishes) => [...prevDishes, newDish]);
    } catch (error) {
      console.error("Erro ao criar prato:", error);
    }
  };

  const deleteDish = async (dishId: string) => {
    try {
      setDishes((prevDishes) =>
        prevDishes.filter((dish) => dish.id !== dishId),
      );
    } catch (error) {
      console.error("Erro ao deletar prato:", error);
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

