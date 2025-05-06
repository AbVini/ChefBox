import { SectionCards } from "@/components/section-cards";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { DashboardProvider } from "@/context/DashboardContext";
import { useNavigate } from "react-router";

export default function Dashboard() {
  const navigate = useNavigate();
  return (
    <DashboardProvider>
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <div className="flex rounded-xl bg-[#F7F4FF] mx-4 p-16 min-h-[350px]">
              <section className="w-full flex flex-col items-start justify-center">
                <h2 className="text-4xl font-medium text-[#434343] mb-4">
                  Seus pratos, pedidos e ofertas <br />{" "}
                  <span className="font-bold">em um só lugar!</span>
                </h2>

                <p className="text-[#999999] mb-4">
                  Gerencie sua cozinha da maneira que preferir que a gente cuida
                  dos números!
                </p>

                <Button size="xl" onClick={() => navigate("/pedidos")}>
                  Gerenciar meus pedidos
                </Button>
              </section>

              <div className="w-full relative flex justify-end">
                <img
                  src={
                    new URL("../../assets/cozinheira-tech.png", import.meta.url)
                      .href
                  }
                  className="max-h-[400px] absolute -right-20 -top-35"
                  style={{ pointerEvents: "none" }}
                />
              </div>
            </div>

            <SectionCards />

            <section className="flex gap-8 w-full p-4">
              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-[#434343]">
                    Últimos pedidos
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <Carousel>
                    <CarouselContent>
                      {[1, 2, 3, 4].map(() => (
                        <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                          <Card className="w-full bg-[#F7F7F7]">
                            <CardContent className="text-[#434343] flex flex-col gap-4">
                              <section className="relative flex flex-col ">
                                <div className="h-6 w-6 bg-[#FFCF40] rounded-full absolute -top-2 -right-2"></div>
                                <h4 className="text-lg font-bold">#3415</h4>
                                <p>Feijoada completa ...</p>
                              </section>

                              <section className="flex justify-between items-center">
                                <section>
                                  <h5 className="font-bold">R$56,90</h5>
                                  <p className="text-xs">23/04/2025 20:26</p>
                                </section>
                                <section>
                                  <Button size="sm">
                                    <img
                                      src={
                                        new URL(
                                          "../../assets/go-to.png",
                                          import.meta.url,
                                        ).href
                                      }
                                      className="w-4"
                                    />
                                  </Button>
                                </section>
                              </section>
                            </CardContent>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                  </Carousel>
                </CardContent>
              </Card>

              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-[#434343]">
                    Avaliações
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <Carousel>
                    <CarouselContent>
                      {[1, 2, 3, 4].map(() => (
                        <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                          <Card className="w-full bg-[#F7F7F7]">
                            <CardContent className="text-[#434343] flex flex-col gap-4">
                              <section className="relative flex flex-col ">
                                <section className="text-lg font-bold flex items-center gap-1 mb-2">
                                  <section className="flex">
                                    {[1, 2, 3, 4, 5].map(() => (
                                      <img
                                        src={
                                          new URL(
                                            "../../assets/estrela.png",
                                            import.meta.url,
                                          ).href
                                        }
                                        className="max-h-6"
                                      />
                                    ))}
                                  </section>
                                  <p>5.0</p>
                                </section>
                                <p className="text-sm">
                                  Acho que foi o melhor camarão ao molho pesto
                                  comi nos últimos tempos!
                                </p>
                              </section>

                              <section className="flex justify-between">
                                <section>
                                  <p className="text-xs">23/04/2025 20:32 </p>
                                </section>
                                <section>
                                  <p className="font-bold text-xs">
                                    Jorge Santos
                                  </p>
                                </section>
                              </section>
                            </CardContent>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                  </Carousel>
                </CardContent>
              </Card>
            </section>

            {/* <DataTable data={data} /> */}
          </div>
        </div>
      </div>
    </DashboardProvider>
  );
}
