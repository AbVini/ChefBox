import { Button } from "@/components/ui/button";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Select, SelectContent, SelectItem } from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useOrdersContext } from "@/context/OrdersContext";
import { OrderStatus, renderStatusIcon, STATUS_CONFIG } from "@/utils/status-config";
import { SelectTrigger } from "@radix-ui/react-select";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
// import orders  from "../orders/orders.json"; 

export default function Orders() {

    //para usar o json local, descomente o import 
    //basicamente vc precisa fazer dois passos simples, blz?
    //ta rodando o projeto? agora to
    
    const [currentPage, setCurrentPage] = useState(1);
    const [isSelectOpen, setIsSelectOpen] = useState(false);
    const itemsPerPage = 10;
    const { setSelectedOrder, orders} = useOrdersContext();
    const [filteredOrders, setFilteredOrders] = useState(orders);
    const navigate = useNavigate();


    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = filteredOrders.slice(startIndex, endIndex);

    useEffect(() => {
        setFilteredOrders(orders);
    }, [orders]);

    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);


    const tableHeaders = ['ID', 'STATUS', 'CRIADO EM', 'RESUMO', 'CLIENTE', 'TOTAL', 'AÇÃO'];

    const handleToggle = () => {
        setIsSelectOpen((prev) => !prev); 
    };

    const handleChange = (value: OrderStatus) => {
        setFilteredOrders(orders.filter((order) => order.status === value));
    }
        

    return (

        <div className="bg-white p-4 rounded-lg shadow-md m-12 border border-[var(--color-border-gray)]">
            <Table>
                <TableHeader>
                    <TableRow>
                        {tableHeaders.map((header) => (
                            <TableHead key={header} className="text-[var(--color-font-color-tertiary)] font-semibold">
                                {header === "STATUS" ? (

                                    <Select onOpenChange={handleToggle} onValueChange={handleChange}>
                                        <SelectTrigger className="flex items-center gap-1">
                                            {header}
                                            <ChevronDown
                                                size={16}
                                                className={`text-gray-500 transition-transform duration-300 ${isSelectOpen ? "rotate-180" : "rotate-360"}`}
                                            />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Object.keys(STATUS_CONFIG).map((status) => (
                                                <SelectItem key={status} value={status}>
                                                    {renderStatusIcon(status)}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>

                                ) : (
                                    header
                                )}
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
