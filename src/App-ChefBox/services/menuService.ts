import { ChefMenuDto } from "@/interfaces/chefMenu";
import axios from "axios";


export async function GetChefMenu(chefId: string): Promise<ChefMenuDto> {
    const API_BASE_URL = 'https://localhost:5000';
    const response = await axios.get(`${API_BASE_URL}/api/menu/chef/${chefId}`);
    if (!response.status.toString().startsWith('2')) {
        throw new Error(`Error fetching menu for chef ${chefId}: ${response.statusText}`);
    }
    const data = await response.data();
    return {
        chef: {
            id: data.chef.id,
            name: data.chef.name,
            email: data.chef.email,
            foodType: data.chef.foodType,
            Address: data.chef.Address,
            City: data.chef.City,
            About: data.chef.About
        },
        dishes: data.dishes,
        totalDishes: data.totalDishes
    } as ChefMenuDto;
}


