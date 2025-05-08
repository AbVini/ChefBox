export interface SpecialOffer {
  id: string;
  chefId: string;
  dishId: string;
  newPrice: number;
  expiresAt: string;
}

export interface Dish {
  id: string;
  chefId: string;
  name: string;
  foodType: string;
  description: string;
  price: number;
  imageUrl: string;
  specialOffer: SpecialOffer | null;
  createdAt: string;
  updatedAt: string;
}

export interface SpecialOfferDto {
  newPrice: number;
  expiresAt: string;
}


export interface SpecialOfferUpdateDto { 
  newPrice: number;
  expiresAt: string;
}