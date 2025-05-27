import { useDashboard } from "@/context/DashboardContext";
import { Image } from "@/components/ui/image";
import { Images } from "@/assets/index";

export function SectionCards() {
  const { totals, loading } = useDashboard();

  const cardItems = [
    {
      title: "Pedidos",
      value: loading ? "-" : totals?.totalOrders || 0,
      img: Images.pedidos,
    },
    {
      title: "Avaliações",
      value: 84,
      img: Images.avaliacoes,
    },
    {
      title: "Nota média",
      value: "4.7",
      img: Images.avaliacaoEstrela,
    },
    {
      title: "Pratos",
      value: loading ? "-" : totals?.totalDishes || 0,
      img: Images.pratos,
    },
    {
      title: "Ofertas",
      value: loading ? "-" : totals?.totalValidSpecialOffers || 0,
      img: Images.ofertas,
    },    {
      title: "Faturado",
      value: "R$8.750,12",
      img: Images.dinheiro,
    },
  ];

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-6">
      {" "}
      {cardItems.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <Image src={item.img} className="h-10" alt={item.title} />

          <section>
            <h2 className="text-[#434343]">{item.title}</h2>
            <p className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-[#434343]">
              {item.value}
            </p>
          </section>
        </div>
      ))}
    </div>
  );
}
