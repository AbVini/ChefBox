import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardSection
} from "@/components/ui/card";

import {
  IconShoppingCart,
  IconMessageChatbot,
  IconStar,
  IconCoin,
  IconCirclePercentage,
  IconSoup
} from "@tabler/icons-react";

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-6">
      <Card className="@container/card">
        <CardHeader>
          <CardSection>
            <IconShoppingCart
              size={48}
              color="#898989"
              className="opacity-20"
            />
            <section>
              <CardDescription>Pedidos</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                174
              </CardTitle>
            </section>
          </CardSection>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardSection>
            <IconMessageChatbot
              size={48}
              color="#898989"
              className="opacity-20"
            />
            <section>
              <CardDescription>Avaliações</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                174
              </CardTitle>
            </section>
          </CardSection>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardSection>
            <IconStar size={48} color="#898989" className="opacity-20" />

            <section>
              <CardDescription>Nota Média</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                174
              </CardTitle>
            </section>
          </CardSection>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardSection>
            <IconSoup size={48} color="#898989" className="opacity-20" />

            <section>
              <CardDescription>Pratos</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                174
              </CardTitle>
            </section>
          </CardSection>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardSection>
            <IconCirclePercentage size={48} color="#898989" className="opacity-20" />
            <section>
              <CardDescription>Ofertas</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                174
              </CardTitle>
            </section>
          </CardSection>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardSection>
            <IconCoin size={48} color="#898989" className="opacity-20" />
            <section>
              <CardDescription>Faturado</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                R$ 8.500,55
              </CardTitle>
            </section>
          </CardSection>
        </CardHeader>
      </Card>
    </div>
  );
}
