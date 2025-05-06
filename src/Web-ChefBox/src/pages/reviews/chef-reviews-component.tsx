import { useState } from "react";
import { ChefReviewsTable } from "./chef-reviews-table";
import { mockReviews as reviews } from "./review";

export const ChefReviewsComponent = () => {
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const pageCount = Math.ceil(reviews.length / pageSize);
  const paged = reviews.slice((page - 1) * pageSize, page * pageSize);

  return (
    // <Card>
    //   <CardContent>
    //     <ChefReviewsTable items={paged} />

    //     <div className="flex justify-end space-x-2 mt-4">
    //       {/* <Button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
    //         Anterior
    //       </Button> */}
    //       {/* {[...Array(pageCount)].map((_, i) => (
    //         <Button
    //           key={i}
    //           variant={page === i + 1 ? "default" : "outline"}
    //           onClick={() => setPage(i + 1)}
    //         >
    //           {i + 1}
    //         </Button>
    //       ))} */}
    //       {/* <Button
    //         disabled={page === pageCount}
    //         onClick={() => setPage((p) => p + 1)}
    //       >
    //         Próximo
    //       </Button> */}
    //     </div>
    //   </CardContent>
    // </Card>
    <div className="m-12">
      <div className="h-full bg-white p-4 rounded-lg shadow-md border border-[var(--color-border-gray)]">
        <ChefReviewsTable items={paged} />{" "}
      </div>
    </div>
  );
};
