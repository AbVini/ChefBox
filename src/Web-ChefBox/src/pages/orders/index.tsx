import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { JSX, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useOrdersContext } from "@/context/OrdersContext";
import { useNavigate } from "react-router";
//import orders from "../orders/orders.json"; 
//import { Order } from "@/types";

export default function Orders() {

    //para usar o json local, descomente o import 
    //basicamente vc precisa fazer dois passos simples, blz?
    //ta rodando o projeto? agora to
    
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 2;
    const { fetchOrders, orders,setSelectedOrder, selectedOrder } = useOrdersContext();
    const navigate = useNavigate();


    //const [currentPage, setCurrentPage] = useState(1);
    //const itemsPerPage = 10;// aqui vc muda os itens por pagin, dps eu vou subir uma melhoria pq isso aqui ta mto ruim kkkk
    //const { fetchOrders,setSelectedOrder, selectedOrder } = useOrdersContext();
    //const navigate = useNavigate();


    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);


    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = orders.slice(startIndex, endIndex);

    const totalPages = Math.ceil(orders.length / itemsPerPage);

    const renderStatusIcon = (status: string) => {
        const statusIcons: Record<string, JSX.Element> = {
            PENDING: <span className="text-yellow-500">🟡 PENDENTE</span>,
            ACCEPTED: <span className="text-green-500">🟢 ACEITO</span>,
            OUT_FOR_DELIVERY: <span className="text-purple-500">🟣 SAIU PARA ENTREGA</span>,
            DELIVERED: <span className="text-blue-500">🔵 ENTREGUE</span>,
            REJECTED: <span className="text-red-500">🔴 REJEITADO</span>,
        };
        return statusIcons[status] || <span>❓ DESCONHECIDO</span>;
    };

    const tableHeaders = ['ID', 'STATUS', 'CRIADO EM', 'RESUMO', 'CLIENTE', 'TOTAL', 'AÇÃO'];

    //const localOrders: Order[] = orders.map(order => ({
    //    id: order.orderId,
    //    customerId: Math.random().toString(10).substring(2, 9),
    //    customerName: order.customerName,
    //    customerAddress: "Endereço não disponível nos dados locais",
    //    chefId: "local-chef",
    //    items: order.items.map(orderItem => ({
            //dishId: `dish-${Math.random().toString(36).substring(2, 9)}`,
           // quantity: orderItem.quantity,
            //dishName: orderItem.dishName
        //})),
        //totalPrice: order.totalPrice,
        //status: order.status as any,
    //    createdAt: order.createdAt,
    //    updatedAt: order.updatedAt
    //}));

    return (
        
        <div className="bg-white p-4 rounded-lg shadow-md m-12 border border-[var(--color-border-gray)]">
            <Table>
                <TableHeader>
                    <TableRow>
                        {tableHeaders.map((header) => (
                            <TableHead key={header} className="text-[var(--color-font-color-tertiary)] font-semibold">
                                {header}
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {currentData.map((order) => (
                        <TableRow key={order.id}>
                            <TableCell className="py-5">{order.id}</TableCell>
                            <TableCell>{renderStatusIcon(order.status)}</TableCell>
                            <TableCell>
                                {new Date(order.createdAt).toLocaleString("pt-BR", {
                                    dateStyle: "short",
                                    timeStyle: "short",
                                }).replace(",", "")}
                            </TableCell>
                            <TableCell title={order.items.map((item) => `${item.quantity}x ${item.dishName}`).join(", ")}>
                                {order.items
                                    .map((item) => `${item.quantity}x ${item.dishName}`)
                                    .join(", ")
                                    .slice(0, 50)
                                    .concat(order.items.map((item) => `${item.quantity}x ${item.dishName}`).join(", ").length > 50 ? "..." : "")}
                            </TableCell>
                            <TableCell>{order.customerName}</TableCell>
                            <TableCell>R$ {order.totalPrice.toFixed(2).replace(".", ",")}</TableCell>
                            <TableCell>
                                <Button
                                    size="sm"
                                    className="bg-[var(--font-color-secondary)] rounded-md w-[38.53px] h-[28.33px]"
                                    onClick={() => {
                                        setSelectedOrder(order);
                                        navigate(`/pedidos/detalhes`);
                                    }}
                                >
                                    <img
                                        src={
                                            new URL(
                                                "../../assets/go-to.png",
                                                import.meta.url
                                            ).href
                                        }
                                        className="w-4"
                                    />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <div className="flex mt-4 ">
                <Pagination className="justify-end">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious onClick={() => { setCurrentPage((prev) => Math.max(prev - 1, 1)) }
                            } />
                        </PaginationItem>

                        {Array.from({ length: totalPages }, (_, index) => (
                            <PaginationItem key={index}>
                                <PaginationLink
                                    onClick={() => setCurrentPage(index + 1)}
                                    className={currentPage === index + 1 ? "font-bold" : ""}
                                    isActive={currentPage === index + 1}
                                >
                                    {index + 1}
                                </PaginationLink>
                            </PaginationItem>
                        ))}
                        <PaginationItem>
                            <PaginationNext onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </div>
    );
}
