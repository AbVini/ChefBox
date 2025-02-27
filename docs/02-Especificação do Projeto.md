# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas

### 1. Mariana Souza – A Profissional Ocupada

<img src="https://github.com/user-attachments/assets/07971aef-9c0c-4dca-a4a2-5fd1077d5b9d" width="250" height="250">

**Idade:** 32 anos  
**Profissão:** Gerente de Marketing  
**Estilo de vida:** Agitado, mora sozinha e tem pouco tempo para cozinhar.  
**Necessidade:** Busca refeições saudáveis e saborosas sem precisar cozinhar diariamente.  
**Motivação para usar o ChefBox:** Quer praticidade e variedade no cardápio, sem depender de delivery industrializado.  
**Desafios:** Dietas restritivas e falta de tempo para preparar alimentos saudáveis.  
**Como o ChefBox ajuda?** Conecta Mariana a chefs especializados em alimentação saudável que oferecem refeições equilibradas sob medida.

---

### 2. João Mendes – O Personal Chef Empreendedor

<img src="https://github.com/user-attachments/assets/2d539a49-1ba3-4849-b8df-279c928fef95" width="250" height="250">

**Idade:** 27 anos  
**Profissão:** Chef autônomo  
**Estilo de vida:** Apaixonado por gastronomia, deseja expandir sua clientela.  
**Necessidade:** Encontrar uma plataforma confiável para divulgar seu trabalho e conseguir mais clientes.  
**Motivação para usar o ChefBox:** A oportunidade de ser contratado diretamente por clientes interessados em sua culinária.  
**Desafios:** Concorrer com restaurantes e apps tradicionais de entrega.  
**Como o ChefBox ajuda?** Permite que João crie um perfil profissional e seja encontrado por clientes que valorizam chefs independentes.

---

### 3. Gabriela Santos – A Dona de Casa Empreendedora

<img src="https://github.com/user-attachments/assets/ef9de58b-a20e-45c5-a80f-b8e761f3adb1" width="250" height="250">

**Idade:** 49 anos  
**Profissão:** Dona de casa e cozinheira autônoma  
**Estilo de vida:** Mãe de dois filhos, administra a casa e adora cozinhar.  
**Necessidade:** Busca uma forma de complementar a renda sem precisar sair de casa.  
**Motivação para usar o ChefBox:** Quer monetizar seu talento na cozinha e alcançar mais clientes.  
**Desafios:** Dificuldade em divulgar seu trabalho e encontrar clientes de forma consistente.  
**Como o ChefBox ajuda?** Permite que Gabriela crie um perfil profissional e venda suas refeições caseiras para clientes da região.

---

### 4. Carlos Lima – O Atleta

<img src="https://github.com/user-attachments/assets/5cd65d19-126f-4088-a087-a3b3a58ecdd1" width="250" height="250">

**Idade:** 42 anos  
**Profissão:** Atleta de Triatlo  
**Estilo de vida:** Esportista e defensor de uma alimentação balanceada.  
**Necessidade:** Encontrar refeições alinhadas com suas necessidades nutricionais sem precisar cozinhar.  
**Motivação para usar o ChefBox:** Contratar chefs que possam preparar refeições específicas para sua dieta.  
**Desafios:** Difícil encontrar opções de delivery que atendam às suas exigências nutricionais.  
**Como o ChefBox ajuda?** Conecta Carlos a chefs que personalizam refeições de acordo com suas metas fitness.

## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

| EU COMO... `PERSONA` | QUERO/PRECISO ... `FUNCIONALIDADE`                             | PARA ... `MOTIVO/VALOR`                                      |
| -------------------- | -------------------------------------------------------------- | ------------------------------------------------------------ |
| Mariana              | Encontrar chefs que ofereçam refeições saudáveis e balanceadas | Se alimentar bem sem perder tempo cozinhando                 |
| João                 | Criar um perfil detalhado com fotos, descrição e cardápio      | Clientes conhecerem o seu trabalho e contratar seus serviços |
| Gabriela             | Oferecer pratos caseiros a preços acessíveis                   | Complementar minha renda sem sair de casa                    |
| Carlos               | Contratar chefs especializados em dietas esportivas            | Manter sua alimentação alinhada com seus treinos             |

## Processos BPMNRF

### Cadastro/Login de usuários

![Login Chefbox](https://github.com/user-attachments/assets/28140536-d2ac-4b69-a190-e039d9a94474)

### Cadastro, edição e remoção de marmitas

![Crud marmita Chefbox](https://github.com/user-attachments/assets/31857e4c-d859-43c4-97c6-a8fd68f253a2)

### Busca e listagem de cardápios

![Cardapios Chefbox](https://github.com/user-attachments/assets/114d0d2c-17fb-44d8-9e6c-3beac2804178)

### Realização e confirmação de pedidos

![Pedidos Chefbox](https://github.com/user-attachments/assets/94a35a7a-9b4f-49c3-86fe-3329c791a7ac)

###

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

<strong>Crie no mínimo 12 Requisitos funcionais, 6 não funcionais e 3 restrições</strong>
<strong>Cada aluno será responsável pela execução completa (back, web e mobile) de pelo menos 2 requisitos que será acompanhado pelo professor</strong>

### Requisitos Funcionais

| ID    | Descrição do Requisito                                                                                                           | Prioridade | Responsável |
|-------|----------------------------------------------------------------------------------------------------------------------------------|------------|-------------|
| RF-01 | Permitir cadastro e login de usuários (clientes e chefs).                                                                        | ALTA       | A definir   |
| RF-02 | Permitir edição de perfis de clientes e chefs, incluindo dados adicionais como descrição pessoal e localização.                  | MEDIA      | A definir   |
| RF-03 | Permitir que chefs cadastrem, editem e removam marmitas.                                                                         | ALTA       | A definir   |
| RF-04 | Exibir cardápios dos chefs para os clientes.                                                                                     | ALTA       | A definir   |
| RF-05 | Permitir busca e uso de filtros para localizar chefs e marmitas.                                                                 | MEDIA      | A definir   |
| RF-06 | Permitir que o cliente faça pedidos com múltiplos itens e quantidades.                                                           | ALTA       | A definir   |
| RF-07 | Após realização do pedido deve ser exibido as informações de pagamento do chef e o valor a ser cobrado.                          | MEDIA      | A definir   |
| RF-08 | Permitir que o chef gerencie seu horário de funcionamento, permitindo a realização de pedidos somente nas datas definidas.       | BAIXA      | A definir   |
| RF-09 | Manter histórico de pedidos, permitir avaliações e respostas de feedback.                                                        | ALTA       | A definir   |
| RF-10 | Permitir que o chef aceite ou recuse o pedido do cliente.                                                                        | ALTA       | A definir   |
| RF-11 | Permitir que o chef cadastre ofertas de tempo limitado para suas marmitas.                                                       | BAIXA      | A definir   |
| RF-12 | Notificar o cliente e o chef sobre as atualizações dos pedidos em tempo real.                                                    | ALTA       | A definir   |
                             
### Requisitos não Funcionais

|ID        | Descrição do Requisito                                                                                                                                                          | Prioridade |
|----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|
| RNF-01.1 | A aplicação deve criptografar as credenciais de acesso e utilizar conexão segura durante o cadastro e login de usuários.                                                        | ALTA       |
| RNF-01.2 | A autenticação deve exibir um feedback ao usuário (sucesso, erro, etc) em até 3 segundos, garantindo uma boa disponibilidade mesmo em horários de pico.                         | MÉDIA      |
| RNF-02.1 | As operações de cadastro, edição e remoção de marmitas devem ter tempo de resposta de no máximo 2 segundos para requisições em condições normais de uso.                        | MEDIA      |
| RNF-03.1 | A listagem de cardápios deve carregar em até 2 segundos para 95% das requisições em condições normais de uso.                                                                   | ALTA       |
| RNF-03.2 | A exibição dos cardápios deve seguir boas práticas de acessibilidade, facilitando a navegação para usuários com limitações.                                                     | MEDIA      |
| RNF-04.1 | A funcionalidade de busca deve retornar resultados em até 3 segundos para 95% das requisições em condições normais de uso.                                                      | MEDIA      |
| RNF-04.2 | A aplicação deve estar disponível 99% do tempo a funcionalidade de pesquisa, reduzindo indisponibilidades que prejudiquem a experiência do usuário                              | ALTA       |
| RNF-05.1 | A aplicação deve apresentar claramente o valor total a ser cobrado do usuário, com layout simples e sem ambiguidades.                                                           | MEDIA      |
| RNF-06.1 | A atualização do horário de funcionamento do chef deve ser processado em até no máximo, 2 segundos, evitando que pedidos sejam feitos fora do horário de funcionamento.         | MEDIA      |
| RNF-07.1 | O histórico de pedidos e avaliações deve ser mantido por pelo menos 1 ano.                                                                                                      | ALTA       |
| RNF-07.2 | As avaliações devem possuir mecanismos de integridade, impedindo que clientes ou chefs apaguem ou alterem os dados                                                              | MEDIA      |
| RNF-08.1 | A criação de ofertas de tempo limitado deve incluir um mecanismo automático de expiração, removendo ofertas sem necessidade de intervenção manual                               | BAIXA      |
| RNF-09.1 | As notificações em tempo real (via WebSockets ou push) devem ter latência máxima de 3 segundos entre o evento que as gerou e a notificação ser exibida ao usuário.              | ALTA       |
| RNF-09.2 | A aplicação deve ser capaz de enviar notificações simultâneas para até X usuários sem queda de performance.                                                                     | ALTA       |

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

| ID  | Restrição                                                             |
| --- | --------------------------------------------------------------------- |
| 01  | A aplicação deverá ser concluída dentro de um cronograma específico.  |
| 02  | O sistema deverá utilizar o MongoDB como banco de dados.              |
| 03  | O projeto deverá integrar um API Gateway para gerenciamento das APIs. |

Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
>
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)

## Diagrama de Casos de Uso

<img src="https://lucid.app/publicSegments/view/873a91c0-7817-44df-bdc5-f3cb7636afc9/image.png">

Vou criar a matriz de rastreabilidade para seu projeto ChefBox, com base nos requisitos funcionais e não funcionais que você já levantou.

# Matriz de Rastreabilidade

| Requisito | RF-01 | RF-02 | RF-03 | RF-04 | RF-05 | RF-06 | RF-07 | RF-08 | RF-09 | RF-10 | RF-11 | RF-12 | RNF-01.1 | RNF-01.2 | RNF-02.1 | RNF-03.1 | RNF-03.2 | RNF-04.1 | RNF-04.2 | RNF-05.1 | RNF-06.1 | RNF-07.1 | RNF-07.2 | RNF-08.1 | RNF-09.1 | RNF-09.2 |
| --------- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | -------- | -------- | -------- | -------- | -------- | -------- | -------- | -------- | -------- | -------- | -------- | -------- | -------- | -------- |
| RF-01     | X     |       |       |       |       |       |       |       |       |       |       |       | X        | X        |          |          |          |          |          |          |          |          |          |          |          |          |
| RF-02     |       | X     |       |       |       |       |       |       |       |       |       |       | X        |          |          |          |          |          |          |          |          |          |          |          |          |          |
| RF-03     |       |       | X     |       |       |       |       |       |       |       |       |       |          |          | X        |          |          |          |          |          |          |          |          |          |          |          |
| RF-04     |       |       | X     | X     |       |       |       |       |       |       |       |       |          |          |          | X        | X        |          |          |          |          |          |          |          |          |          |
| RF-05     |       |       |       | X     | X     |       |       |       |       |       |       |       |          |          |          |          |          | X        | X        |          |          |          |          |          |          |          |
| RF-06     |       |       |       | X     |       | X     | X     |       |       |       |       |       |          |          |          |          |          |          |          |          |          |          |          |          |          |          |
| RF-07     |       |       |       |       |       | X     | X     |       |       |       |       |       |          |          |          |          |          |          |          | X        |          |          |          |          |          |          |
| RF-08     |       |       |       |       |       | X     |       | X     |       |       |       |       |          |          |          |          |          |          |          |          | X        |          |          |          |          |          |
| RF-09     |       |       |       |       |       |       |       |       | X     |       |       |       |          |          |          |          |          |          |          |          |          | X        | X        |          |          |          |
| RF-10     |       |       |       |       |       | X     |       |       |       | X     |       | X     |          |          |          |          |          |          |          |          |          |          |          |          | X        | X        |
| RF-11     |       |       | X     | X     |       |       |       |       |       |       | X     |       |          |          |          |          |          |          |          |          |          |          |          | X        |          |          |
| RF-12     |       |       |       |       |       |       |       |       |       | X     |       | X     |          |          |          |          |          |          |          |          |          |          |          |          | X        | X        |
| RNF-01.1  | X     | X     |       |       |       |       |       |       |       |       |       |       | X        |          |          |          |          |          |          |          |          |          |          |          |          |          |
| RNF-01.2  | X     |       |       |       |       |       |       |       |       |       |       |       |          | X        |          |          |          |          |          |          |          |          |          |          |          |          |
| RNF-02.1  |       |       | X     |       |       |       |       |       |       |       |       |       |          |          | X        |          |          |          |          |          |          |          |          |          |          |          |
| RNF-03.1  |       |       |       | X     |       |       |       |       |       |       |       |       |          |          |          | X        |          |          |          |          |          |          |          |          |          |          |
| RNF-03.2  |       |       |       | X     |       |       |       |       |       |       |       |       |          |          |          |          | X        |          |          |          |          |          |          |          |          |          |
| RNF-04.1  |       |       |       |       | X     |       |       |       |       |       |       |       |          |          |          |          |          | X        |          |          |          |          |          |          |          |          |
| RNF-04.2  |       |       |       |       | X     |       |       |       |       |       |       |       |          |          |          |          |          |          | X        |          |          |          |          |          |          |          |
| RNF-05.1  |       |       |       |       |       |       | X     |       |       |       |       |       |          |          |          |          |          |          |          | X        |          |          |          |          |          |          |
| RNF-06.1  |       |       |       |       |       |       |       | X     |       |       |       |       |          |          |          |          |          |          |          |          | X        |          |          |          |          |          |
| RNF-07.1  |       |       |       |       |       |       |       |       | X     |       |       |       |          |          |          |          |          |          |          |          |          | X        |          |          |          |          |
| RNF-07.2  |       |       |       |       |       |       |       |       | X     |       |       |       |          |          |          |          |          |          |          |          |          |          | X        |          |          |          |
| RNF-08.1  |       |       |       |       |       |       |       |       |       |       | X     |       |          |          |          |          |          |          |          |          |          |          |          | X        |          |          |
| RNF-09.1  |       |       |       |       |       |       |       |       |       | X     |       | X     |          |          |          |          |          |          |          |          |          |          |          |          | X        |          |
| RNF-09.2  |       |       |       |       |       |       |       |       |       | X     |       | X     |          |          |          |          |          |          |          |          |          |          |          |          |          | X        |

# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma estanque. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Com diagramas bem organizados que permitem gerenciar o tempo nos projetos, o gerente de projetos agenda e coordena tarefas dentro de um projeto para estimar o tempo necessário de conclusão.

![Diagrama de rede simplificado notação francesa (método francês)](img/02-diagrama-rede-simplificado.png)

O gráfico de Gantt ou diagrama de Gantt também é uma ferramenta visual utilizada para controlar e gerenciar o cronograma de atividades de um projeto. Com ele, é possível listar tudo que precisa ser feito para colocar o projeto em prática, dividir em atividades e estimar o tempo necessário para executá-las.

![Gráfico de Gantt](img/02-grafico-gantt.png)

## Gerenciamento de Equipe

O gerenciamento adequado de tarefas contribuirá para que o projeto alcance altos níveis de produtividade. Por isso, é fundamental que ocorra a gestão de tarefas e de pessoas, de modo que os times envolvidos no projeto possam ser facilmente gerenciados.

![Simple Project Timeline](img/02-project-timeline.png)
