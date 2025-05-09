import React from "react";
import { useOfferContext } from "@/context/OfferContext";
import { Button } from "@/components/ui/button";
import { columns } from "./components/columns";
import { DataTable } from "./components/data-table";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router";


const Offers: React.FC = () => {
    const { dishes } = useOfferContext();
    const navigate = useNavigate();
    const data = dishes.map((dish) => ({
        id: dish.specialOffer?.id,
        category: dish.foodType,
        name: dish.name,
        validAt: formatDate(dish.specialOffer!.expiresAt.toString()),
        price: dish.specialOffer?.newPrice.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        }),
    }));

    return (
        <div className="min-h-screen w-full bg-[#FAFCFB]">
            <div className="container mx-auto px-6">
                <div className="flex justify-end mt-12 mb-4">
                    <Button onClick={() => navigate("/ofertas/pratos")}
                        className="bg-[#D73035] hover:bg-[#B71C1C] text-white h-12 px-8 text-base"
                        >
                        Nova oferta
                    </Button>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md border border-[var(--color-border-gray)] w-full">
                    <DataTable columns={columns} data={data} />
                </div>
            </div>
        </div>
    );
};

export default Offers;