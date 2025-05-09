import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, setHours, setMinutes, setSeconds } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useState } from "react";
import { useOfferContext } from "@/context/OfferContext";
import { toast } from "sonner";
import { SpecialOffer, SpecialOfferDto } from "@/types";
import { formatCurrency } from "@/lib/utils";

export function UpdateOfferDialog({ isOpen, onClose, offerId }: { isOpen: boolean; onClose: () => void; offerId: string }) {
    const { updateSpecialOffer } = useOfferContext();
    const [priceInput, setPriceInput] = useState("");
    const [selectedDate, setSelectedDate] = useState<Date | undefined>();


    const [formData, setFormData] = useState<Partial<SpecialOfferDto>>({
        newPrice: 0,
        expiresAt: "",
    });

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        if (date) {
            date.setHours(0, 0, 0, 0);
            setSelectedDate(date);
            setFormData((prev) => ({
                ...prev,
                expiresAt: setSeconds(setMinutes(setHours(date, 23), 59), 59).toISOString(),
            }));
        }
    };

    const handleSubmit = async () => {


        if (!formData.newPrice || formData.newPrice <= 0) {
            toast.error("Por favor, insira um preço promocional válido.");
            return;
        }

        if (!formData.expiresAt) {
            toast.error("Por favor, selecione uma data de validade.");
            return;
        }


        await updateSpecialOffer(offerId, formData as SpecialOffer);
        onClose();

    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="font-bold">Editar Oferta</DialogTitle>
                    <DialogDescription>
                        Altere os detalhes da oferta aqui. Clique em salvar quando terminar.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="price" className="text-right text-base font-semibold">
                            Preço :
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
                                    className="h-10 text-base w-full pl-8 border-[var(--color-border-gray)]"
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
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline" className="w-full justify-start text-left font-normal col-span-3">
                                    {selectedDate ? format(selectedDate, "PPP", { locale: ptBR }) : "Selecione uma data"}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={handleDateChange}
                                    initialFocus
                                    locale={ptBR}
                                    disabled={(date) => date < new Date(new Date().setDate(new Date().getDate()))}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button type="submit" onClick={handleSubmit}>
                        Salvar Alterações
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}