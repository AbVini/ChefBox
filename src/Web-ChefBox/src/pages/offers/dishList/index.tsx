import { Button } from "@/components/ui/button";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDishesContext } from "@/context/DishesContext";
import { translateFoodType } from "@/lib/translations";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const DishList: React.FC = () => {
     const [currentPage, setCurrentPage] = useState(1);
      const itemsPerPage = 5;
      const { dishes, fetchDishes, setSelectedDish, } = useDishesContext();
      const navigate = useNavigate();
    
      useEffect(() => {
        fetchDishes();
      }, []);

      const filteredDishes = dishes.filter((dish) => dish.specialOffer == null);

    
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const currentData = filteredDishes.slice(startIndex, endIndex);
      const totalPages = Math.ceil(filteredDishes.length / itemsPerPage);
    
      const tableHeaders = [
        "Foto",
        "Nome",
        "Categoria",
        "Preço",
        "Criado em",
      ];
    

    


    return (
        <div className="bg-white p-8 rounded-xl shadow-md mt-12 border border-[var(--color-border-gray)] w-full">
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
                        <TableRow key={dish.id} onClick={() => {navigate(`/ofertas/create`); setSelectedDish(dish);}} className="cursor-pointer hover:bg-gray-100">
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
                                {new Date(dish.createdAt)
                                    .toLocaleString("pt-BR", {
                                        dateStyle: "short",
                                        timeStyle: "short",
                                    })
                                    .replace(",", "")}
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
    );
};

export default DishList;