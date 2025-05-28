import { Dish, FoodType } from "./dish";

export interface ChefMenuDto {
    chef: {
        id: string;
        name: string;
        email: string;
        foodType: FoodType;
        Address: string;
        City: string;
        About: string;
    };
    dishes: Dish[];
    totalDishes: number;
}