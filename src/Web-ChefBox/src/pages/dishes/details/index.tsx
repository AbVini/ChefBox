import { useEffect, useState } from "react";
import { useDishesContext } from "@/context/DishesContext";
import { useParams, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dish } from "@/types/dish";
import { toast } from "sonner";
import { translateFoodType } from "@/lib/translations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const foodTypes = [
  "BRAZILIAN",
  "JAPANESE",
  "ITALIAN",
  "FRENCH",
  "VEGAN",
  "VEGETARIAN",
  "HEALTHY",
  "DESSERT",
  "ARABIC",
  "MEXICAN",
  "MEDITERRANEAN",
  "INDIAN",
  "OTHER",
] as const;

export default function DishDetails() {
  const { dishId } = useParams();
  const navigate = useNavigate();
  const { selectedDish, fetchDishById, updateDish, createDish, deleteDish } =
    useDishesContext();
  const [isEditing, setIsEditing] = useState(!dishId);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Dish>>({
    name: "",
    foodType: "",
    description: "",
    price: 0,
    imageUrl: "",
  });
  const [priceInput, setPriceInput] = useState("");

  useEffect(() => {
    if (dishId) {
      fetchDishById(dishId).catch(() => {
        toast.error("Não foi possível carregar os detalhes do prato.");
        navigate("/pratos");
      });
    }
  }, [dishId]);

  useEffect(() => {
    if (selectedDish) {
      setFormData(selectedDish);
      if (selectedDish.price !== undefined) {
        setPriceInput((selectedDish.price * 100).toFixed(0));
      }
    }
  }, [selectedDish]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatCurrency = (value: string) => {
    if (!value) return "";
    const numericValue = value.replace(/\D/g, "");
    const floatValue = parseFloat(numericValue) / 100;
    return floatValue.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 12) value = value.slice(0, 12);
    setPriceInput(value);
    const floatValue = parseFloat(value) / 100;
    setFormData((prev) => ({
      ...prev,
      price: isNaN(floatValue) ? 0 : floatValue,
    }));
  };

  const handleFoodTypeChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      foodType: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (dishId) {
        await updateDish(dishId, formData);
        toast.success("Prato atualizado com sucesso!");
      } else {
        await createDish(
          formData as Omit<Dish, "id" | "createdAt" | "updatedAt">,
        );
        toast.success("Prato criado com sucesso!");
      }
      navigate("/pratos");
    } catch {
      toast.error("Não foi possível salvar o prato. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!dishId) return;
    setIsLoading(true);
    try {
      await deleteDish(dishId);
      toast.success("Prato excluído com sucesso!");
      navigate("/pratos");
    } catch {
      toast.error("Não foi possível excluir o prato. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (dishId) {
      setIsEditing(false);
      setFormData(selectedDish || {});
      if (selectedDish?.price !== undefined) {
        setPriceInput((selectedDish.price * 100).toFixed(0));
      }
    } else {
      navigate("/pratos");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FAFCFB]">
      <div className="py-6">
        <div className="bg-white p-8 rounded-xl shadow-md border border-[var(--color-border-gray)] mx-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold mb-2">
                {dishId ? "Detalhes do Prato" : "Novo Prato"}
              </h1>
              <p className="text-gray-500">
                Preencha os dados do prato para cadastrar ou editar.
              </p>
            </div>
            {dishId && !isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-[#D73035] hover:bg-[#B71C1C] text-white"
              >
                Editar
              </Button>
            )}
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              <div>
                <Label
                  htmlFor="name"
                  className="block text-sm font-medium mb-1"
                >
                  Nome do prato
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name || ""}
                  onChange={handleInputChange}
                  disabled={!isEditing || isLoading}
                  className="h-10 text-base w-full"
                  placeholder="Digite o nome do prato"
                  required
                />
              </div>
              <div>
                <Label
                  htmlFor="foodType"
                  className="block text-sm font-medium mb-1"
                >
                  Categoria
                </Label>
                <Select
                  value={formData.foodType || ""}
                  onValueChange={handleFoodTypeChange}
                  disabled={!isEditing || isLoading}
                >
                  <SelectTrigger className="h-10 text-base w-full">
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {foodTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {translateFoodType(type)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label
                  htmlFor="price"
                  className="block text-sm font-medium mb-1"
                >
                  Preço
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    R$
                  </span>
                  <Input
                    id="price"
                    name="price"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={formatCurrency(priceInput)}
                    onChange={handlePriceChange}
                    disabled={!isEditing || isLoading}
                    className="h-10 text-base w-full pl-8"
                    placeholder="0,00"
                    required
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="imageUrl"
                  className="block text-sm font-medium mb-1"
                >
                  URL da Imagem
                </Label>
                <Input
                  id="imageUrl"
                  name="imageUrl"
                  value={formData.imageUrl || ""}
                  onChange={handleInputChange}
                  disabled={!isEditing || isLoading}
                  className="h-10 text-base w-full"
                  placeholder="Cole aqui a URL da imagem do prato"
                  required
                />
              </div>
              <div>
                <Label
                  htmlFor="description"
                  className="block text-sm font-medium mb-1"
                >
                  Descrição
                </Label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description || ""}
                  onChange={handleInputChange}
                  disabled={!isEditing || isLoading}
                  className="w-full h-28 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D73035] disabled:opacity-50 text-base"
                  placeholder="Descreva o prato, ingredientes, acompanhamentos, etc."
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-8">
              {isEditing ? (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    className="h-10 px-8 text-sm"
                    disabled={isLoading}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    className="h-10 px-8 text-sm bg-[#D73035] hover:bg-[#B71C1C] text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? "Salvando..." : "Salvar"}
                  </Button>
                </>
              ) : (
                dishId && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={handleDelete}
                    className="h-10 px-8 text-sm"
                    disabled={isLoading}
                  >
                    {isLoading ? "Excluindo..." : "Excluir"}
                  </Button>
                )
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

