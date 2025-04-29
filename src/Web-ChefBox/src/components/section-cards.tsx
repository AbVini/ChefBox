const data = {
  navMain: [
    {
      title: "Pedidos",
      value: 145,
      img: "../public/pedidos.png",
    },
    {
      title: "Avaliações",
      value: 84,
      img: "../public/avaliacoes.png",
    },
    {
      title: "Nota média",
      value: '4.7',
      img: "../public/avaliacao-estrela.png",
    },
    {
      title: "Pratos",
      value: 12,
      img: "../public/pratos.png",
    },
    {
      title: "Ofertas",
      value: 6,
      img: "../public/ofertas.png",
    },
    {
      title: "Faturado",
      value: "R$8.750,12",
      img: "../public/dinheiro.png",
    },
  ],
};

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-6">
      {data.navMain.map((item) => (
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
