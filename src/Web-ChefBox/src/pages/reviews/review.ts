import { ReviewItem } from "./types";

export const mockReviews: ReviewItem[] = [
  {
    review: {
      customerId: "TEST-USER-1",
      rating: "FIVE",
      comment: "Excelente! Superou minhas expectativas.",
      createdAt: "2025-05-01T20:21:31.32Z",
    },
    orderItems: [
      { dishId: "d1", dishName: "Prato Teste", quantity: 1 },
    ],
  },
  {
    review: {
      customerId: "Ana Paula",
      rating: "FOUR",
      comment: "Gostoso, mas poderia vir mais quente.",
      createdAt: "2025-04-28T18:05:12.00Z",
    },
    orderItems: [
      { dishId: "d2", dishName: "Frango com Quiabo", quantity: 1 },
      { dishId: "d3", dishName: "Porção de Batata Frita", quantity: 1 },
    ],
  },
  {
    review: {
      customerId: "Carlos Eduardo",
      rating: "THREE",
      comment: "Massa do sanduíche estava um pouco crua.",
      createdAt: "2025-04-25T12:30:45.10Z",
    },
    orderItems: [
      { dishId: "d4", dishName: "Sanduíche Natural", quantity: 2 },
    ],
  },
  {
    review: {
      customerId: "Mariana Silva",
      rating: "TWO",
      comment: "Não gostei do molho, muito forte.",
      createdAt: "2025-04-22T20:45:00.00Z",
    },
    orderItems: [
      { dishId: "d5", dishName: "Moqueca de Peixe", quantity: 1 },
    ],
  },
  {
    review: {
      customerId: "Ricardo Lima",
      rating: "ONE",
      comment: "Demorou demais e chegou frio.",
      createdAt: "2025-04-20T14:10:20.50Z",
    },
    orderItems: [
      { dishId: "d6", dishName: "Galinhada Caipira", quantity: 1 },
    ],
  },
  {
    review: {
      customerId: "Beatriz Costa",
      rating: "FIVE",
      comment: "Maravilhoso! Voltarei sempre.",
      createdAt: "2025-04-18T19:22:11.11Z",
    },
    orderItems: [
      { dishId: "d7", dishName: "Tropeiro Especial", quantity: 1 },
    ],
  },
  {
    review: {
      customerId: "Fernando Souza",
      rating: "FOUR",
      comment: "Bom custo-benefício.",
      createdAt: "2025-04-16T11:05:33.00Z",
    },
    orderItems: [
      { dishId: "d8", dishName: "Frango com Batata Doce", quantity: 1 },
    ],
  },
  {
    review: {
      customerId: "Juliana Rocha",
      rating: "THREE",
      comment: "Porção pequena, mas sabor ok.",
      createdAt: "2025-04-14T17:50:55.55Z",
    },
    orderItems: [
      { dishId: "d9", dishName: "Escondidinho de Carne", quantity: 1 },
    ],
  },
];
