import { useDashboard } from "@/context/DashboardContext";

export function SectionCards() {
  
  const { totals, loading } = useDashboard();
  
  const cardItems = [
    {
      title: "Pedidos",
      value: loading ? "-" : totals?.totalOrders || 0,
      img: "../assets/pedidos.png",
    },
    {
      title: "Avaliações",
      value: 84,
      img: "../assets/avaliacoes.png",
    },
    {
      title: "Nota média",
      value: '4.7',
      img: "../assets/avaliacao-estrela.png",
    },
    {
      title: "Pratos",
      value: loading ? "-" : totals?.totalDishes || 0,
      img: "../assets/pratos.png",
    },
    {
      title: "Ofertas",
      value: loading ? "-" : totals?.totalValidSpecialOffers || 0,
      img: "../assets/ofertas.png",
    },
    {
      title: "Faturado",
      value: "R$8.750,12",
      img: "../assets/dinheiro.png",
    },
  ];
  
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-6">
      {cardItems.map((item) => (
        <div v-for="item" className="flex items-center gap-2">
          <img src={new URL(item.img, import.meta.url).href} className="h-10" />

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
