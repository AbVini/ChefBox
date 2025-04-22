# Arquitetura da Solução

![arquitetura-solucao](https://github.com/user-attachments/assets/da336485-9717-43c0-9ea7-f9b11749b9b8)

## **Visão Geral**

A arquitetura do **ChefBox** foi projetada para garantir escalabilidade, alta disponibilidade e desempenho otimizado, utilizando os serviços gerenciados do **Microsoft Azure**.

## **Componentes e Integração**

### **Frontend Web - Azure Static Web Apps**

O frontend web da aplicação será uma **Single Page Application (SPA)** desenvolvida em **React**, hospedada no **Azure Static Web Apps**. Essa escolha permite:

- **Distribuição global otimizada via Content Delivery Network (CDN)**, reduzindo a latência para usuários em diferentes regiões.
- **Escalabilidade horizontal automática**, garantindo desempenho mesmo sob alta demanda.
- **Integração nativa com o GitHub Actions**, permitindo deploys contínuos e automatizados.

### **Aplicação Mobile - React Native**

Para usuários móveis, a aplicação será desenvolvida em **React Native**, consumindo as APIs da aplicação por meio da camada de gerenciamento do **Azure API Management**. Essa abordagem assegura:

- **Experiência unificada entre diferentes sistemas operacionais**.
- **Acesso simplificado e seguro aos serviços de backend**.

### **Gerenciamento de APIs - Azure API Management**

O **Azure API Management** atua como camada de **API Gateway**, centralizando e gerenciando todas as chamadas da aplicação. Suas funções incluem:

- **Autenticação e autorização**, permitindo controle refinado de acesso às APIs.
- **Rate limiting e caching**, protegendo contra abusos e melhorando o desempenho.
- **Monitoramento e logging de chamadas de API**, facilitando análise de uso e depuração.

Todas as requisições originadas do frontend **(web ou mobile)** passam pelo API Management, que as direciona para os serviços apropriados no backend.

### **Backend - Azure App Service**

O backend será desenvolvido em **.NET** e hospedado no **Azure App Service**, um serviço gerenciado que permite:

- **Escalabilidade automática** conforme a carga de trabalho aumenta.
- **Gerenciamento simplificado de infraestrutura**, sem necessidade de administração direta de servidores.
- **Integração nativa com o GitHub Actions**, permitindo deploys contínuos e automatizados.

O **Azure App Service** processa as requisições enviadas pelo **API Management**, executa as regras de negócio e consulta os bancos de dados e serviços de armazenamento conforme necessário.

### **Banco de Dados - Azure Cosmos DB for MongoDB**

O **Azure Cosmos DB for MongoDB** será utilizado como principal banco de dados da aplicação, funcionando como um **wrapper compatível com MongoDB**. A utilização de um banco de dados NoSQL nos garante flexibilidade, enquanto os **replicaSets** permitem uma arquitetura distribuída que aproveita o recurso de **Change Stream** para monitoramento em tempo real de alterações no banco de dados, além de possibilitar a separação estratégica de operações de inserção e consulta entre diferentes conjuntos de réplicas, otimizando o desempenho do sistema.

- **Escalabilidade horizontal**, permitindo acomodar grandes volumes de dados sem perda de desempenho.
- **Modelo flexível de documentos**, que se adapta bem ao dinamismo das informações manipuladas na plataforma.
- **Baixa latência**, garantindo rápida resposta mesmo em diferentes localizações.

### **Armazenamento de Arquivos - Azure Blob Storage**

O **Azure Blob Storage** será utilizado para **armazenamento de arquivos estáticos**, como imagens de perfis, comprovantes entre outros. Esse serviço oferece:

- **Hot Storage** para arquivos frequentemente acessados.
- **Integração direta com o App Service e API Management**, permitindo recuperação eficiente dos arquivos.

## **Fluxo de Integração**

1. **Usuário acessa o frontend (Web ou Mobile)** e interage com a aplicação.
2. **Frontend se comunica com o Azure API Management**, que valida e encaminha as requisições ao backend.
3. **Azure App Service recebe a requisição**, processa a lógica de negócio e interage com os serviços necessários:
   - **Consulta ou gravação de dados no MongoDB**.
   - **Armazenamento ou recuperação de arquivos no Azure Blob Storage**.
4. **A resposta é enviada de volta ao frontend** via API Management.

Essa arquitetura modular e desacoplada permite **expansão futura**, como integração com **futuros gateways de pagamento, notificações push e inteligência artificial** para sistema de recomendações.

## Diagrama de Classes

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Classes”.

> - [Diagramas de Classes - Documentação da IBM](https://www.ibm.com/docs/pt-br/rational-soft-arch/9.6.1?topic=diagrams-class)
> - [O que é um diagrama de classe UML? | Lucidchart](https://www.lucidchart.com/pages/pt/o-que-e-diagrama-de-classe-uml)

## Documentação do Banco de Dados MongoDB

Este documento descreve a estrutura e o esquema do banco de dados não relacional utilizado por nosso projeto, baseado em MongoDB. O MongoDB é um banco de dados NoSQL que armazena dados em documentos JSON (ou BSON, internamente), permitindo uma estrutura flexível e escalável para armazenar e consultar dados.

## Esquema do Banco de Dados

### Coleção: User

Armazena as informações dos usuários (chefs e clientes) do sistema.

Estrutura do Documento



```Json
{
  "_id":  "ObjectId('67e44f09505fdc8595ba1631')",
  "name": "Leonardo Vilela Cardoso",
  "email": "leonardo@chefbox.com.br",
  "password": "",
  "type": "CHEF",
  "foodType": null,
  "address": "Rua Rio Grande do Sul, 780 - Santo Agostinho, Belo Horizonte",
  "city": "",
  "about": "Chef especializado em culinária mineira contemporânea com mais de 15 anos de experiência. Formado pela Escola de Gastronomia de Belo Horizonte, busco trazer o melhor da comida caseira com um toque gourmet.",
  "createdAt": "2025-03-26T19:01:29.136Z",
  "updatedAt": "2025-04-09T18:58:22.586Z",
  "isOpen": true,
  "operatingHours": [
    {
      "_id": "ObjectId('67f6c34edf7f71f9f570b117')",
      "dayOfWeek": "Sunday",
      "openingTime": "08:00:00",
      "closingTime": "18:30:00"
    }
  ],
  "paymentInfo": [
    {
      "_id": "ObjectId('67f6b1644e4119a1bab9d065')",
      "paymentType": "PIX",
      "paymentKey": "11111111111"
    }
  ]
}
```

#### Descrição dos Campos

> - <strong>\_id:</strong> Identificador único do usuário gerado automaticamente pelo MongoDB.
> - <strong>name:</strong> Nome completo do usuário.
> - <strong>email:</strong> Endereço de email do usuário.
> - <strong>password:</strong> Hash da senha do usuário.
> - <strong>type:</strong> Tipo do usuário (CHEF ou CUSTOMER).
> - <strong>foodType:</strong> Especialidade de culinária do chef (Por exemplo: HEALTHY, VEGAN, etc).
> - <strong>address:</strong> Endereço do usuário.
> - <strong>about:</strong> Descrição das habilidades/pratos do chef.
> - <strong>city:</strong> Cidade de residência do usuário.
> - <strong>createdAt:</strong> Data e hora de criação do usuário.
> - <strong>updatedAt:</strong> Data e hora da última atualização dos dados do usuário.
> - <strong>isOpen</strong> Campo booleano que indica se o chef está aceitando pedidos.
> - <strong>operatingHours</strong> Lista com os horários de funcionamento contendo os seguintes atributos:
> - <strong>_id:</strong> Identificador da faixa de horário de funcionamento.
> - <strong>dayOfWeek:</strong> Dia correspondente a faixa de horário de funcionamento.
> - <strong>openingTime:</strong> Horário de início de funcionamento.
> - <strong>closingTime:</strong> Horário de fim de funcionamento.
> - <strong>paymentInfo:</strong> Lista de opções de pagamento aceitas pelo chef contendo os seguintes atributos:
> - <strong>_id:</strong> Identificador da opção de pagamento.
> - <strong>paymentType:</strong> Tipo de pagamento (Por exemplo: PIX).
> - <strong>paymentKey:</strong> Valor da chave de pagamento (Por exemplo o valor da chave PIX)

### Coleção: Dish

Armazena as informações referentes aos pratos de cada Chef.

Estrutura do Documento

```Json
{
    "_id": "ObjectId('5f7e1ccf9b2a4f1a9c38b9a2')",
    "chefId": "ObjectId('67e44f09505fdc8595ba1631')",
    "name": "Feijoada Tradicional Mineira",
    "description": "Feijoada completa com todas as carnes (costela, lombo, linguiça, paio e carne seca), acompanha arroz branco, couve refogada, farofa, laranja e molho de pimenta caseiro.",
    "price": 38.90,
    "imageUrl": "https://minhasreceitinhas.com.br/wp-content/uploads/2022/09/feijoada-facil-300x300.jpg",
    "createdAt": "2024-08-29T10:30:00Z",
    "updatedAt": "2024-08-29T11:30:00Z"
}
```

#### Descrição dos Campos

> - <strong>\_id:</strong> Identificador único do prato gerado automaticamente pelo MongoDB.
> - <strong>chefId</strong> Identificador único do chef que criou o prato.
> - <strong>name:</strong> Nome do prato.
> - <strong>description:</strong> Descrição detalhada do prato.
> - <strong>price:</strong> Preço do prato.
> - <strong>imageUrl:</strong> URL da imagem do prato.
> - <strong>createdAt:</strong> Data e hora de criação do prato.
> - <strong>updatedAt:</strong> Data e hora da última atualização dos dados do prato.

### Coleção: Order

Armazena as informações dos produtos disponíveis no sistema.

```Json
{
    "_id": "ObjectId('5f7e1ccf9b2a4f1a9c38b9a2')",
    "customerId": "ObjectId('67e44f09505fdc8595ba1631')",
    "chefId": "ObjectId('67e44f09505fdc8595ba1631')",
    "items": [
      {
         "dishId": "ObjectId('67e44f09505fdc8595ba1632')",
         "quantity": 2
      }
    ]
    "totalPrice": 77.80,
    "status": "PENDING",
    "createdAt": "2024-08-29T10:30:00Z",
    "updatedAt": "2024-08-29T11:30:00Z"
    "review": {
         "rating": 5,
         "comment": "A comida estava muito saborosa e veio em boa quantidade!",
         "createdAt": "2025-04-09T19:52:08.278+00:00"
    }
    
}
```

#### Descrição dos Campos

> - <strong>\_id:</strong> Identificador único do usuário gerado automaticamente pelo MongoDB.
> - <strong>customerId:</strong> Identificador único do usuário que fez o pedido.
> - <strong>chefId:</strong> Identificador único do chef que recebeu o pedido.
> - <strong>items:</strong> Lista de pratos do pedido contendo os seguintes atributos:
> - <strong>dishId:</strong> Identificador único do prato.
> - <strong>quantity:</strong> Quantidade de pratos no pedido.
> - <strong>totalPrice:</strong> Preço total do pedido, calculado a partir do preço da unitário do pratos vezes a quantidade.
> - <strong>status:</strong> Status do pedido (Por exemplo: PENDING, OUT_FOR_DELIVERY, DELIVERED).
> - <strong>createdAt:</strong> Data e hora de criação do pedido.
> - <strong>updatedAt:</strong> Data e hora da última atualização dos dados do pedido.
> - <strong>review:</strong> Objeto contendo atributos referentes a avaliação do pedido:
> - <strong>rating:</strong> Nota da avaliação do pedido.
> - <strong>comment:</strong> Comentário da avaliação do pedido.
> - <strong>createdAt:</strong> Data e hora da avaliação do pedido.


### Coleção: Notification

Armazena as notificações enviadas para o usuário (CHEF ou CUSTOMER).

Estrutura do Documento

```Json
{
    "_id": "ObjectId('67f6c073df7f71f9f570b114')",
    "userId": "ObjectId('67e44f09505fdc8595ba1631')",
    "message": "Novo pedido recebido!",
    "type": "NEW_ORDER",
    "isRead": false,
    "createdAt": "2024-08-29T11:00:00Z"
}
```

#### Descrição dos Campos

> - <strong>\_id:</strong> Identificador único da notificação gerado automaticamente pelo MongoDB.
> - <strong>userId:</strong> Referência ao identificador do usuário que recebeu a notificação.
> - <strong>message:</strong> Mensagem enviada para o usuário.
> - <strong>type:</strong> Tipo de notificação enviada (NEW_ORDER, DELIVERED, etc).
> - <strong>isRead:</strong> Variável booleana que armazena se a notificação já foi lida.
> - <strong>createdAt:</strong> Data e hora de criação da notificação.


### Boas Práticas

Validação de Dados: Implementar validação de esquema e restrições na aplicação para garantir a consistência dos dados.

Monitoramento e Logs: Utilize ferramentas de monitoramento e logging para acompanhar a saúde do banco de dados e diagnosticar problemas.

Escalabilidade: Considere estratégias de sharding e replicação para lidar com crescimento do banco de dados e alta disponibilidade.

### Material de Apoio da Etapa

Na etapa 2, em máterial de apoio, estão disponíveis vídeos com a configuração do mongo.db e a utilização com Bson no C#

## Modelo ER (Somente se tiver mais de um banco e outro for relacional)

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.

As referências abaixo irão auxiliá-lo na geração do artefato “Modelo ER”.

> - [Como fazer um diagrama entidade relacionamento | Lucidchart](https://www.lucidchart.com/pages/pt/como-fazer-um-diagrama-entidade-relacionamento)

## Esquema Relacional (Somente se tiver mais de um banco e outro for relacional)

O Esquema Relacional corresponde à representação dos dados em tabelas juntamente com as restrições de integridade e chave primária.

As referências abaixo irão auxiliá-lo na geração do artefato “Esquema Relacional”.

> - [Criando um modelo relacional - Documentação da IBM](https://www.ibm.com/docs/pt-br/cognos-analytics/10.2.2?topic=designer-creating-relational-model)

## Modelo Físico (Somente se tiver mais de um banco e outro for relacional)

Entregar um arquivo banco.sql contendo os scripts de criação das tabelas do banco de dados. Este arquivo deverá ser incluído dentro da pasta src\bd.

## Tecnologias Utilizadas

Para a implementação da solução, foi adotado um conjunto de tecnologias modernas e amplamente utilizadas no mercado, divididas entre backend e frontend, além de ferramentas auxiliares de desenvolvimento.


*Backend*

- Linguagem: C#

- Framework: .NET (ASP.NET Core)

- Banco de Dados: MongoDB (NoSQL, orientado a documentos)

- Containerização: Docker (facilitando o deploy e padronização do ambiente)

- IDE: Visual Studio (para desenvolvimento e depuração)

Essas tecnologias permitem a criação de uma API robusta, segura e escalável, que se comunica com o banco de dados MongoDB e é exposta via endpoints RESTful.


*Frontend*

- Linguagem: TypeScript

- Framework: React (utilizando hooks e react-router para navegação)

- Estilização: Tailwind CSS (framework utilitário de CSS)

- UI Components: shadcn/ui (biblioteca de componentes acessível e estilizada)

- Empacotador e Servidor de Desenvolvimento: Vite (rápido e moderno)

- IDE: Visual Studio Code

Essas tecnologias juntas permitem uma interface responsiva, rápida e moderna, garantindo uma boa experiência ao usuário.

![image](https://github.com/user-attachments/assets/11eb7333-0067-470a-952c-68f876011c28)


## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
