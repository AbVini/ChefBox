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

  useEffect(() => {
    if (dishId) {
      fetchDishById(dishId).catch(() => {
        toast.error("Não foi possível carregar os detalhes do prato.");
        navigate("/pratos");
      });
    }
  }, [dishId, fetchDishById, navigate]);

  useEffect(() => {
    if (selectedDish) {
      setFormData(selectedDish);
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

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setFormData((prev) => ({
      ...prev,
      price: isNaN(value) ? 0 : value,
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

  return (
    <div className="min-h-screen w-full bg-[#FAFCFB]">
      <div className="py-6">
        <div className="bg-white p-8 rounded-xl shadow-md border border-[var(--color-border-gray)] mx-6">
          <h1 className="text-2xl font-bold mb-2">
            {dishId ? "Detalhes do Prato" : "Novo Prato"}
          </h1>
          <p className="text-gray-500 mb-8">
            Preencha os dados do prato para cadastrar ou editar.
          </p>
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
                  value={formData.name}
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
                  value={formData.foodType}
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
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={handlePriceChange}
                  disabled={!isEditing || isLoading}
                  className="h-10 text-base w-full"
                  placeholder="Digite o preço do prato"
                  required
                />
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
                  value={formData.imageUrl}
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
                  value={formData.description}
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
                    onClick={() => {
                      if (dishId) {
                        setIsEditing(false);
                        setFormData(selectedDish || {});
                      } else {
                        navigate("/pratos");
                      }
                    }}
                    className="h-10 px-8 text-sm"
                    disabled={isLoading}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#D73035] hover:bg-[#D73035]/90 text-white h-10 px-8 text-sm"
                    disabled={isLoading}
                  >
                    {isLoading ? "Salvando..." : "Salvar"}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    className="bg-[#D73035] hover:bg-[#D73035]/90 text-white h-10 px-8 text-sm"
                    onClick={() => setIsEditing(true)}
                    disabled={isLoading}
                  >
                    Editar
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    className="h-10 px-8 text-sm"
                    onClick={handleDelete}
                    disabled={isLoading}
                  >
                    {isLoading ? "Excluindo..." : "Excluir"}
                  </Button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

