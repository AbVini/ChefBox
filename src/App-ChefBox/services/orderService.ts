import { CreateOrderDto, Order } from "@/interfaces/order";
import api from "./api";


export async function CreateOrder(order: CreateOrderDto): Promise<Order> {
    const result = await api.post(`/api/orders`, order);
    return {
        Id: result.data.id,
        OrderNumber: result.data.orderNumber,
        CustomerId: result.data.customerId,
        CustomerName: result.data.customerName,
        CustomerAddress: result.data.customerAddress,
        ChefId: result.data.chefId,
        Items: result.data.items,
        TotalPrice: result.data.totalPrice,
        Status: result.data.status,
        CreatedAt: new Date(result.data.createdAt),
        UpdatedAt: new Date(result.data.updatedAt),
        // Reviews: data.reviews // descomentar se precisar
    } as Order;
}


