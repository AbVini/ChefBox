import { useEffect, useState } from "react";
import { useDishesContext } from "@/context/DishesContext";
import { useNavigate } from "react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { translateFoodType } from "@/lib/translations";

export default function Dishes() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { dishes, fetchDishes, setSelectedDish } = useDishesContext();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDishes();
  }, [fetchDishes]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = dishes.slice(startIndex, endIndex);
  const totalPages = Math.ceil(dishes.length / itemsPerPage);

  const tableHeaders = [
    "Foto",
    "Nome",
    "Tipo",
    "Preço",
    "Oferta Especial",
    "Criado em",
    "Ação",
  ];

  return (
    <div className="min-h-screen w-full bg-[#FAFCFB]">
      <div className="container mx-auto px-6">
        <div className="flex justify-end mt-12 mb-4">
          <Button
            onClick={() => navigate("/pratos/novo")}
            className="bg-[var(--font-color-secondary)] text-white h-12 px-8 text-base"
          >
            Novo prato
          </Button>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-md border border-[var(--color-border-gray)] w-full">
          <Table>
            <TableHeader>
              <TableRow>
                {tableHeaders.map((header) => (
                  <TableHead
                    key={header}
                    className="text-[var(--color-font-color-tertiary)] font-semibold uppercase"
                  >
                    {header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.map((dish) => (
                <TableRow key={dish.id}>
                  <TableCell>
                    <img
                      src={dish.imageUrl}
                      alt={dish.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  </TableCell>
                  <TableCell>{dish.name}</TableCell>
                  <TableCell>{translateFoodType(dish.foodType)}</TableCell>
                  <TableCell>
                    R$ {dish.price.toFixed(2).replace(".", ",")}
                  </TableCell>
                  <TableCell>
                    {dish.specialOffer ? (
                      <div className="flex flex-col">
                        <span className="text-green-600">
                          R${" "}
                          {dish.specialOffer.newPrice
                            .toFixed(2)
                            .replace(".", ",")}
                        </span>
                        <span className="text-xs text-gray-500">
                          Válido até:{" "}
                          {new Date(
                            dish.specialOffer.expiresAt,
                          ).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell>
                    {new Date(dish.createdAt)
                      .toLocaleString("pt-BR", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })
                      .replace(",", "")}
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      className="bg-[var(--font-color-secondary)] rounded-md w-[38.53px] h-[28.33px]"
                      onClick={() => {
                        setSelectedDish(dish);
                        navigate(`/pratos/detalhes/${dish.id}`);
                      }}
                    >
                      <img
                        src={
                          new URL("../../assets/go-to.png", import.meta.url)
                            .href
                        }
                        className="w-4"
                      />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex mt-4">
            <Pagination className="justify-end">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => {
                      setCurrentPage((prev) => Math.max(prev - 1, 1));
                    }}
                  />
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
                  <PaginationNext
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>
    </div>
  );
}

