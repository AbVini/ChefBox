import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDishesContext } from "@/context/DishesContext";
import { useOfferContext } from "@/context/OfferContext";
import { formatCurrency } from "@/lib/utils";
import { SpecialOffer, SpecialOfferDto } from "@/types";
import { ptBR } from "date-fns/locale";
import { ChevronLeftIcon } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

const CreateOffer: React.FC = () => {
    const { selectedDish } = useDishesContext();
    const { createSpecialOffer } = useOfferContext();
    const [priceError, setPriceError] = useState(false);
    const [dateError, setDateError] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState<Partial<SpecialOfferDto>>({
        newPrice: 0,
        expiresAt: "",
    });

    const [priceInput, setPriceInput] = useState("");
    const [selectedDate, setSelectedDate] = useState<Date | undefined>();


    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPriceError(false);
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 12) value = value.slice(0, 12);
        setPriceInput(value);
        const floatValue = parseFloat(value) / 100;
        setFormData((prev) => ({
            ...prev,
            newPrice: isNaN(floatValue) ? 0 : floatValue,
        }));
    };

    const handleDateChange = (date: Date | undefined) => {
        setDateError(false);
        if (date) {
            date.setHours(0, 0, 0, 0);
            setSelectedDate(date);
            setFormData((prev) => ({
                ...prev,
                expiresAt: date.toISOString(),
            }));
        }
    }

    const hanldleSubmit = async () => {
        if (!selectedDish) {
            toast.error("Nenhum prato selecionado.");
            return;
        }

        if (!formData.newPrice || formData.newPrice <= 0) {
            toast.error("Por favor, insira um preço promocional válido.");
            setPriceError(true);
            return;
        }

        if (!formData.expiresAt) {
            toast.error("Por favor, selecione uma data de validade.");
            setDateError(true);
            return;
        }


        await createSpecialOffer(selectedDish?.id, formData as SpecialOffer);

    };

    return (
        <>
            <div className="flex flex-col mt-6 bg-white p-8 rounded-xl shadow-md border border-[var(--color-border-gray)] w-full">
                <h1 className="text-xl">{`Defina uma oferta para `}<strong>{selectedDish?.name}</strong> :</h1>
                <div className="flex flex-col gap-1 mt-4 mb-4 border bg-white p-4 rounded-md shadow w-fit">
                    <p>Preço Atual :</p>
                    <p className="text-2xl font-semibold text-[var(--text-red)]">
                        {selectedDish?.price.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        })}
                    </p>
                </div>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-2 w-fit">
                        <Label
                            htmlFor="price"
                            className="block text-sm font-medium mb-1 text-base font-semibold"
                        >
                            Preço Promocional :
                        </Label>
                        <div>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                                    R$
                                </span>
                                <Input
                                    id="price"
                                    name="price"
                                    type="text"
                                    inputMode="numeric"
                                    value={formatCurrency(priceInput)}
                                    onChange={handlePriceChange}
                                    className={`h-10 text-base w-full pl-8 ${priceError ? "border-red-500 border-2" : "border-[var(--color-border-gray)]"}`}
                                    placeholder="0,00"
                                    required

                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="validUntil" className="text-right text-base font-semibold">
                            Válido Até :
                        </Label>
                        <div className="w-fit p-0">
                            <Calendar
                                className={`rounded-md border ${dateError ? "border-red-500 border-2" : "border-[var(--color-border-gray)]"}`}
                                mode="single"
                                selected={selectedDate}
                                onSelect={handleDateChange}
                                initialFocus
                                locale={ptBR}
                                disabled={(date) => date < new Date(new Date().setDate(new Date().getDate()))}
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-4 mt-4">
                        <Button
                            variant="secondary"
                            onClick={() => { navigate(-1) }}
                        >
                            Cancelar
                        </Button>
                        <Button
                            onClick={hanldleSubmit}
                        >
                            Criar Oferta
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CreateOffer;