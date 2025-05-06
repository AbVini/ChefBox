import { useOrdersContext } from "@/context/OrdersContext";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export default function OrderDetails() {
    const { selectedOrder, updateOrderStatus, setSelectedOrder } = useOrdersContext();
    const navigate = useNavigate();
    const [observations, setObservations] = useState("");

    useEffect(() => {
        if (!selectedOrder) {
            navigate("/pedidos");
        }
    }, [selectedOrder, navigate]);

    const renderStatusIcon = (status: string) => {
        const statusIcons: Record<string, React.ReactElement> = {
            PENDING: <span className="text-yellow-500">🟡 PENDENTE</span>,
            ACCEPTED: <span className="text-green-500">🟢 ACEITO</span>,
            OUT_FOR_DELIVERY: <span className="text-purple-500">🟣 SAIU PARA ENTREGA</span>,
            DELIVERED: <span className="text-blue-500">🔵 ENTREGUE</span>,
            REJECTED: <span className="text-red-500">🔴 REJEITADO</span>,
        };
        return statusIcons[status] || <span>❓ DESCONHECIDO</span>;
    };

    const handleAcceptOrder = async () => {
        if (selectedOrder) {
            try {
                const updatedOrder = await updateOrderStatus(selectedOrder.id, "ACCEPTED");
                setSelectedOrder(updatedOrder);
            } catch (error) {
                console.error("Erro ao aceitar pedido:", error);
            }
        }
    };

    const handleRejectOrder = async () => {
        if (selectedOrder) {
            try {
                const updatedOrder = await updateOrderStatus(selectedOrder.id, "REJECTED");
                setSelectedOrder(updatedOrder);
            } catch (error) {
                console.error("Erro ao rejeitar pedido:", error);
            }
        }
    };

    const handleDeliverOrder = async () => {
        if (selectedOrder) {
            try {
                const updatedOrder = await updateOrderStatus(selectedOrder.id, "OUT_FOR_DELIVERY");
                setSelectedOrder(updatedOrder);
            } catch (error) {
                console.error("Erro ao atualizar status para entrega:", error);
            }
        }
    };

    const handleCompleteOrder = async () => {
        if (selectedOrder) {
            try {
                const updatedOrder = await updateOrderStatus(selectedOrder.id, "DELIVERED");
                setSelectedOrder(updatedOrder);
            } catch (error) {
                console.error("Erro ao marcar pedido como entregue:", error);
            }
        }
    };

    const handleSaveObservations = () => {
        console.log("Observações salvas:", observations);
    };

    if (!selectedOrder) {
        return null;
    }
    
    return (
        <div className="bg-white p-4 rounded-lg shadow-md m-12 border border-[var(--color-border-gray)]">
            <h1 className="text-2xl font-semibold mb-2">Detalhe do Pedido</h1>
            <p className="text-gray-500 mb-6">Acompanhar seus pedidos nunca foi tão fácil!</p>

            <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <h2 className="text-lg font-semibold mb-4">Informações do Pedido</h2>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <p className="text-gray-500 text-sm mb-1">ID</p>
                        <p className="font-medium">{selectedOrder.id}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm mb-1">STATUS</p>
                        <p>{renderStatusIcon(selectedOrder.status)}</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <p className="text-gray-500 text-sm mb-1">CRIADO EM</p>
                        <p className="font-medium">
                            {new Date(selectedOrder.createdAt).toLocaleString("pt-BR", {
                                dateStyle: "short",
                                timeStyle: "short",
                            }).replace(",", "")}
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm mb-1">FORMA DE PAGAMENTO</p>
                        <p className="font-medium">Pagamento na entrega - Débito</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <p className="text-gray-500 text-sm mb-1">CLIENTE</p>
                        <p className="font-medium">{selectedOrder.customerName}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm mb-1">ENDEREÇO</p>
                        <p className="font-medium">{selectedOrder.customerAddress}</p>
                    </div>
                </div>
            </div>

            <div className="mb-8">
                <h2 className="text-lg font-semibold mb-4">Itens do Pedido</h2>
                
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-[var(--color-font-color-tertiary)] font-semibold">QUANTIDADE</TableHead>
                            <TableHead className="text-[var(--color-font-color-tertiary)] font-semibold">ITEM</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {selectedOrder.items.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell className="py-4">{item.quantity}</TableCell>
                                <TableCell>{item.dishName}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                
                <div className="flex justify-end mt-6">
                    <div className="text-right">
                        <p className="text-gray-500 text-sm">TOTAL</p>
                        <p className="text-xl font-bold">R$ {selectedOrder.totalPrice.toFixed(2).replace(".", ",")}</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-center gap-4">
                {selectedOrder.status === "PENDING" && (
                    <>
                        <Button 
                            onClick={handleAcceptOrder} 
                            className="bg-green-500 hover:bg-green-600 px-6"
                        >
                            ACEITAR
                        </Button>
                        <Button 
                            onClick={handleRejectOrder} 
                            className="bg-red-500 hover:bg-red-600 px-6"
                        >
                            REJEITAR
                        </Button>
                    </>
                )}
                {selectedOrder.status === "ACCEPTED" && (
                    <Button 
                        onClick={handleDeliverOrder} 
                        className="bg-purple-500 hover:bg-purple-600 px-6"
                    >
                        SAIR PARA ENTREGA
                    </Button>
                )}
                {selectedOrder.status === "OUT_FOR_DELIVERY" && (
                    <Button 
                        onClick={handleCompleteOrder}
                        className="bg-blue-500 hover:bg-blue-600 px-6"
                    >
                        MARCAR COMO ENTREGUE
                    </Button>
                )}
            </div>

            {(selectedOrder.status === "DELIVERED" || selectedOrder.status === "REJECTED") && (
                <div className="mt-8 border-t pt-6">
                    <h2 className="text-lg font-semibold mb-4">Observações</h2>
                    <textarea
                        placeholder="Adicione observações sobre este pedido"
                        className="w-full mb-4"
                        value={observations}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setObservations(e.target.value)}
                    />
                    <Button 
                        onClick={handleSaveObservations}
                        className="bg-blue-500 hover:bg-blue-600"
                    >
                        Salvar Observações
                    </Button>
                </div>
            )}
        </div>
    );
}