import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Star } from "lucide-react";
import { ReviewItem } from "./types";

const ratingMap: Record<ReviewItem["review"]["rating"], number> = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

interface Props {
  items: ReviewItem[];
}

export const ChefReviewsTable = ({ items }: Props) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-[var(--color-font-color-tertiary)] font-semibold">
            CLIENTE
          </TableHead>
          <TableHead className="text-[var(--color-font-color-tertiary)] font-semibold">
            NOTA
          </TableHead>
          <TableHead className="text-[var(--color-font-color-tertiary)] font-semibold">
            COMENTÁRIO
          </TableHead>
          <TableHead className="text-[var(--color-font-color-tertiary)] font-semibold">
            PRATO
          </TableHead>
          <TableHead className="text-[var(--color-font-color-tertiary)] font-semibold">
            CRIADO EM
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item, rowIndex) => {
          const stars = ratingMap[item.review.rating] || 0;
          const dishes = item.orderItems.map((d) => d.dishName).join(", ");
          const date = new Date(item.review.createdAt).toLocaleDateString();
          return (
            <TableRow key={rowIndex}>
              <TableCell>{item.review.customerName}</TableCell>
              <TableCell>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((starIndex) => (
                    <Star
                      key={starIndex}
                      fill={starIndex <= stars ? "currentColor" : "none"}
                      stroke="currentColor"
                      className={`w-4 h-4 mr-1 ${
                        starIndex <= stars ? "text-yellow-500" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </TableCell>
              <TableCell>{item.review.comment}</TableCell>
              <TableCell>{dishes}</TableCell>
              <TableCell>{date}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};
