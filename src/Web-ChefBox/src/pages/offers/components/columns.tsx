import { formatDate } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";

type Offer = {
    id: number;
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
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Categoria</div>),
    },
    {
        accessorKey: "name",
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Nome</div>),
    },
    {
        accessorKey: "validAt",
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Valido Ate</div>),
    },
    {
        accessorKey: "price",
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Preco C/ Desconto</div>),
        cell: ({ row }) => <div className="font-bold">{row.original.price}</div>
    },
    {
        accessorKey: "actions",
        header: () => (<div key="Id" className="text-[var(--color-font-color-tertiary)] font-semibold uppercase">Acoes</div>),
        cell: ({ row }) => (
            <div className="flex gap-2">
                <button className="text-blue-500 hover:text-blue-700">Editar</button>
                <button className="text-red-500 hover:text-red-700">Excluir</button>
            </div>
        ),
    },
];
