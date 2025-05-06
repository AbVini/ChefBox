import { Dish, SpecialOfferDto, SpecialOfferUpdateDto } from "../types/dish";
import api from "./api";

const BASE_URL = "/SpecialOffer";

export const offerService = {
  async getAllSpecialOffers(): Promise<Dish[]> {
    const response = await api.get(`${BASE_URL}/all`);
    console.log("Response from getAllSpecialOffers:", response.data);
    return response.data;
  },

  async getSpecialOffer(specialOfferId: string): Promise<Dish> {
    const response = await api.get(`${BASE_URL}/${specialOfferId}`);
    return response.data;
  },

  async createSpecialOffer(dishId: string, specialOfferDto: SpecialOfferDto): Promise<Dish> {
    const response = await api.post(`${BASE_URL}/${dishId}/create`, specialOfferDto);
    return response.data;
  },

  async updateSpecialOffer(specialOfferId: string, specialOfferDto: SpecialOfferUpdateDto): Promise<Dish> {
    const response = await api.put(`${BASE_URL}/${specialOfferId}/update`, specialOfferDto);
    return response.data;
  },

  async deleteSpecialOffer(specialOfferId: string): Promise<void> {
    await api.delete(`${BASE_URL}/${specialOfferId}/delete`);
  },
};