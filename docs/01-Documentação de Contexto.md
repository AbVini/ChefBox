# Introdução

<p align="justify">A evolução tecnológica tem transformado significativamente os padrões de consumo, especialmente no setor de alimentação. Plataformas de delivery, como iFood e Uber Eats, estabeleceram-se como referências no mercado, porém, tendem a priorizar grandes estabelecimentos comerciais, deslocando cozinheiros independentes a uma posição secundária. Nesse contexto, propõe-se o desenvolvimento do ChefBox, uma plataforma inovadora voltada à conexão entre clientes e cozinheiros autônomos, com foco na personalização de marmitas – atendendo a demandas específicas, como dietas low carb ou veganas – e na redução de custos para o usuário final. A solução contempla uma interface mobile para clientes e uma versão web para cozinheiros, promovendo acessibilidade e funcionalidade distintas para cada perfil de usuário. O projeto visa integrar tecnologias de software à economia compartilhada, acompanhando tendências de mercado contemporâneas.
</p>

## Problema

<p align="justify">O mercado de delivery de alimentos, embora consolidado, apresenta limitações estruturais que restringem sua abrangência. Como destacado por Grohmann e Salvagni (2023), o trabalho mediado por plataformas digitais frequentemente amplia a precarização e a informalidade, impactando trabalhadores autônomos que dependem desses serviços para sua subsistência. Além disso, as plataformas digitais tendem a reproduzir desigualdades sociais e econômicas ao privilegiar estabelecimentos já consolidados, enquanto trabalhadores independentes enfrentam barreiras para alcançar visibilidade e competitividade. Assim, identifica-se uma lacuna na oferta de soluções tecnológicas que promovam a interação direta entre cozinheiros autônomos e clientes, atendendo de forma eficiente às demandas por personalização e inclusão econômica.</p>

<p align="justify">Os principais problemas de plataformas como iFood, Rappi, Loggi, Zé Delivery, e outras, são listados abaixo:</p>

| Problema das Grandes Plataformas |
|--------------------------------------|
| Altas taxas para restaurantes e cozinheiros (iFood chega a cobrar 27% por pedido) |
| Priorizam grandes restaurantes e redes |
| Falta de personalização – cardápios fixos e sem adaptações |
| Competição desigual – pequenos negócios têm dificuldade de se destacar |

Além disso, as grandes plataformas de delivery têm se mostrado ineficazes para atender às necessidades específicas de clientes e usuários. Por exemplo:

- iFood: Líder no setor, mas com altas taxas (até 27% por pedido) e priorização de grandes redes, dificultando a competitividade dos pequenos negócios.
- Rappi: Oferece uma ampla gama de serviços além da comida, mas não foca no apoio a cozinheiros independentes.
- Uber Eats: Apesar de ser uma plataforma popular, fechou suas operações de entrega de alimentos no Brasil em 2022, evidenciando a falta de foco no mercado local.
- Pede.ai: Está em crescimento, mas não se dedica exclusivamente a pequenos cozinheiros autônomos.

## Objetivos

<p align="justify">Desenvolver o sistema ChefBox, uma plataforma digital destinada a conectar clientes a cozinheiros independentes, possibilitando a encomenda de marmitas personalizadas e fomentando a participação de produtores autônomos no mercado por meio de uma solução tecnológica integrada.</p>

### Objetivos Específicos
1. Implementar um sistema de cadastro e autenticação seguro para os perfis de clientes e cozinheiros.
2. Projetar módulos diferenciados para cada tipo de usuário: uma aplicação mobile para clientes e uma interface web para cozinheiros, otimizando a usabilidade.
3. Desenvolver funcionalidades de busca, filtragem e reserva que atendam às necessidades de personalização dos clientes e à gestão de disponibilidade dos cozinheiros.
4. Incorporar um sistema de notificações e avaliações para aprimorar a comunicação e a confiabilidade entre os usuários da plataforma.

## Justificativa

<p align="justify">O setor de delivery de alimentos cresceu 7,5% em 2023, consolidando-se como um dos segmentos mais promissores do foodservice. A pandemia acelerou essa adoção, levando 39% dos restaurantes a implementarem o modelo de entrega e com um estudo da Associação Brasileira de Bares e Restaurantes (Abrasel) indicando que 78% dos estabelecimentos passaram a adotar o modelo de entrega. Com uma tendência de crescimento contínuo, o delivery deve representar 35% do mercado de marmitas e 30% da venda de kits de cozinha, enquanto restaurantes presenciais podem perder 25% do mercado para as entregas.</p>

<p align="justify">Diante desse cenário, torna-se essencial desenvolver soluções que conectem diretamente clientes e cozinheiros independentes, possibilitando personalização de refeições e inclusão econômica no setor. Como apontado por Caldas e Carleial (2022), a tecnologia é um impulsionador da economia compartilhada, permitindo que trabalhadores autônomos acessem novos mercados e ampliem sua renda.</p>

<p align="justify">O ChefBox se insere nesse contexto como uma alternativa inovadora, resolvendo problemas enfrentados pelos pequenos produtores dentro das plataformas tradicionais e aproveitando tendências emergentes do setor.</p>

### Diferenciais

Com base nas limitações das grandes plataformas, o ChefBox surge como uma solução inovadora que visa preencher essa lacuna no mercado. A plataforma propõe:

| Problema das Grandes Plataformas | Solução do ChefBox |
|--------------------------------------|------------------------|
| Altas taxas para restaurantes e cozinheiros (iFood chega a cobrar de 12% a 27% por pedido) | Menores taxas, garantindo mais lucro para os cozinheiros |
| Priorizam grandes restaurantes e redes | Foco em cozinheiros independentes, criando oportunidades para novos empreendedores |
| Falta de personalização – cardápios fixos e sem adaptações | Opções customizáveis para atender dietas específicas |
| Competição desigual – pequenos negócios têm dificuldade de se destacar | Cada cozinheiro tem um perfil próprio, com avaliações e recomendações personalizadas |

### Dark Kitchens

<p align="justify">Outro aspecto relevante para o contexto do ChefBox é o conceito de dark kitchens, que se popularizou especialmente durante a pandemia. Essas cozinhas são focadas exclusivamente em preparar alimentos para delivery, sem a necessidade de um espaço físico para atendimento ao cliente. A tendência das dark kitchens vem ganhando força, com um crescimento significativo, refletindo no setor de delivery como uma forma de reduzir custos, aumentar a área de entrega e otimizar a operação.</p>

<p align="justify">Com uma previsão de faturamento global de US$ 1 trilhão até 2030, as dark kitchens são uma solução que vem atraindo empreendedores que buscam um modelo de negócio mais rentável e com maior margem de lucro. De acordo com a Associação Brasileira de Franchising (ABF), 57,4% das franquias de alimentação já utilizam o modelo de dark kitchens, enquanto a consultoria Bain & Company aponta uma margem de lucro bruta de 30%, duas vezes superior à dos restaurantes tradicionais, que é de 15%. O ChefBox pode se beneficiar dessa tendência, permitindo que cozinheiros autônomos ou pequenas cozinhas operem com menor custo e maior flexibilidade, aproveitando a demanda crescente por delivery.</p>

## Público-Alvo

<p align="justify">O sistema ChefBox direciona-se a dois grupos principais de usuários:

1. Clientes: Consumidores que demandam refeições personalizadas, como marmitas adaptadas a dietas específicas (low carb, vegana, sem glúten, entre outras) ou em quantidades maiores a custos acessíveis. Este grupo inclui indivíduos com rotinas intensas, como trabalhadores e estudantes, bem como famílias interessadas em opções saudáveis e econômicas.
2. Cozinheiros Independentes: Profissionais ou entusiastas da culinária que buscam uma alternativa para empreender no mercado alimentício, mas não dispõem de estrutura ou visibilidade para competir com grandes estabelecimentos. Engloba desde chefs qualificados até cozinheiros amadores que desejam gerar renda complementar.</p>


> **Links Úteis**:
> - [Economia compartilhada: impactos e desafios](https://ojs.observatoriolatinoamericano.com/ojs/index.php/olel/article/view/8018)
> - [Trabalhadores(as) em plataformas digitais: precarização e sobrevivência](https://www.scielo.br/j/csp/a/GjVCvCJkB5tMn48MnYcnPbC/?format=html&lang=pt)
> - [Trabalho por plataformas digitais : do aprofundamento da precarização à busca por alternativas democráticas](https://lume.ufrgs.br/handle/10183/272475?locale-attribute=pt_BR)
> - [Setor de Delivery Cresce 7,5% no Brasil](https://historiasdosempresarios.com.br/setor-de-delivery-cresce-75-no-brasil/)
> - [Quais são as Principais Plataformas de Delivery do Brasil?](https://www.icbras.com.br/quais-sao-as-principais-plataformas-de-delivery-do-brasil-listamos-as-7-mais-populares)
> - [Mercado de Delivery no Brasil](https://blog.opinionbox.com/mercado-de-delivery-no-brasil/)
> - [Quem paga a taxa iFood?](https://saipos.com/ifood/taxa-ifood)

