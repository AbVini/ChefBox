import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { chefReviewService } from "@/lib/chefReviewService";
import { ReviewItem } from "./types";
import { ChefReviewsTable } from "./chef-reviews-table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export const ChefReviewsComponent = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await chefReviewService.getReviewsByChef();
        setReviews(data);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Erro ao atualizar horário",
        );
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = reviews.slice(startIndex, endIndex);
  const totalPages = Math.ceil(reviews.length / itemsPerPage);

  if (loading) return <div className="m-12">Carregando avaliações…</div>;
  if (error) return <div className="m-12 text-red-600">Erro: {error}</div>;
  if (reviews.length === 0)
    return <div className="m-12">Nenhuma avaliação encontrada.</div>;

  return (
    <div className="m-12">
      <Card>
        <CardContent>
          <ChefReviewsTable items={currentData} />

          <div className="flex justify-end mt-4">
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
        </CardContent>
      </Card>
    </div>
  );
};
