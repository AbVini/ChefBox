import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { chefReviewService } from "@/lib/chefReviewService";
import { ReviewItem } from "./types";
import { ChefReviewsTable } from "./chef-reviews-table";

export const ChefReviewsComponent = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(1);
  const pageSize = 5;
  const pageCount = Math.ceil(reviews.length / pageSize);
  const paged = reviews.slice((page - 1) * pageSize, page * pageSize);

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

  if (loading) return <div className="m-12">Carregando avaliações…</div>;
  if (error) return <div className="m-12 text-red-600">Erro: {error}</div>;
  if (reviews.length === 0)
    return <div className="m-12">Nenhuma avaliação encontrada.</div>;

  return (
    <div className="m-12">
      <Card>
        <CardContent>
          <ChefReviewsTable items={paged} />

          <div className="flex justify-end space-x-2 mt-4">
            <Button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Anterior
            </Button>
            {[...Array(pageCount)].map((_, i) => (
              <Button
                key={i}
                variant={page === i + 1 ? "default" : "outline"}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              disabled={page === pageCount}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              Próximo
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
