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

export function UpdateOfferDialog({ isOpen, onClose, offerId }: { isOpen: boolean; onClose: () => void; offerId: string }) {
    const { updateSpecialOffer } = useOfferContext();
    const [selectedDate, setSelectedDate] = useState<Date | undefined>();
    const [newPrice, setNewPrice] = useState<number | "">("");

    const handleSave = async () => {
        if (!selectedDate || !newPrice) {
            toast.error("Preencha todos os campos antes de salvar.");
            return;
        }

        // Ajustar a data para 23:59
        const adjustedDate = setSeconds(setMinutes(setHours(selectedDate, 23), 59), 59);

        try {
            await updateSpecialOffer(offerId, {
                newPrice: Number(newPrice),
                expiresAt: adjustedDate.toISOString(),
            });
            toast.success("Oferta atualizada com sucesso!");
            onClose();
        } catch {
            toast.error("Erro ao atualizar a oferta.");
        }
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

                        <div className="flex items-center gap-1">
                            <p className="font-semibold">R$</p>
                            <Input
                                id="price"
                                step="0.01"
                                min="0.01"
                                type="number"
                                placeholder="Digite o novo preço"
                                value={newPrice}
                                onChange={(e) => setNewPrice(e.target.value)}
                            />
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
                                    onSelect={setSelectedDate}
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
                    <Button type="submit" onClick={handleSave}>
                        Salvar Alterações
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}