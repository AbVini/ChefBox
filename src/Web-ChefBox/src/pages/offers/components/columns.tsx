import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useOfferContext } from "@/context/OfferContext";
import { useDialog } from "@/hooks/useOfferDialog";
import { DropdownMenuSeparator } from "@radix-ui/react-dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { UpdateOfferDialog } from "./updateOffer";
import { useEffect } from "react";
import { ArrowUpDown } from "lucide-react";

type Offer = {
    id: string;
    category: string;
    name: string;
    validAt: Date;
    price: number;
};

export const columns: ColumnDef<Offer>[] = [
    {
        accessorKey: "id",
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">ID</div>),
    },
    {
        accessorKey: "category",
        header: ({ column }) => {
            return (
                <div className="flex items-center justify-between">
                    <p className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Categoria</p>
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        <ArrowUpDown color="grey" className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            )
        },
    },
    {
        accessorKey: "name",
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Nome</div>),
    },
    {
        accessorKey: "validAt",
        header: ({ column }) => {
            return (
                <div className="flex items-center justify-between">
                    <p className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Valido até</p>
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        <ArrowUpDown color="grey" className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            )
        },    },
    {
        accessorKey: "price",
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Preco C/ Desconto</div>),
        cell: ({ row }) => <div className="font-bold">{row.original.price}</div>
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const offer = row.original;
            const { deleteSpecialOffer } = useOfferContext();
            const handleDelete = async () => {
                deleteSpecialOffer(offer.id);
            };
            const { isOpen, openDialog, closeDialog } = useDialog();

            useEffect(() => {
                if (isOpen) {
                    document.body.style.pointerEvents = "none";
                } else {
                    document.body.style.pointerEvents = "";
                }

                return () => {
                    document.body.style.pointerEvents = "";
                };
            }, [isOpen]);

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <img
                                src={new URL("../../../assets/JP_Clipboard_Image.png", import.meta.url).href}
                                alt="Menu Icon"
                            />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuItem
                            onClick={handleDelete}
                        >
                            <p className="text-[var(--color-text-red)] font-bold">Excluir</p>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={openDialog}>
                            <p className="text-[var(--color-text-blue)] font-bold">Editar</p>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                    {isOpen && (
                        <UpdateOfferDialog offerId={row.original.id} isOpen={isOpen} onClose={closeDialog} />
                    )}
                </DropdownMenu>
            );
        },
    },
];