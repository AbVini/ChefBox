# Documentação do Projeto de Trabalho em Equipe

## Visão Geral

<div align="justify">

Este documento detalha as etapas e responsabilidades do trabalho em equipe para o desenvolvimento do projeto **ChefBox**.  
O ChefBox é uma plataforma que conecta clientes a chefs independentes, oferecendo uma alternativa acessível e personalizada para alimentação saudável e caseira.

O projeto está dividido em etapas, com prazos, tarefas e responsáveis definidos. Todos os membros participaram ativamente, conforme as práticas de gestão de tempo estabelecidas, registrando início e término de suas atividades.

</div>

---

## Etapa 1: Levantamento

### Objetivo

Coletar e documentar todos os requisitos necessários para o desenvolvimento do projeto.

### Tarefas Realizadas

- Escolha do projeto: definição de desenvolver a aplicação ChefBox.

| Tarefa                                                                                      | Responsável |
| :------------------------------------------------------------------------------------------ | :---------- |
| Diagramas de gerenciamento de tempo e equipe (Gráficos de Gantt e PERT)                     | Carlos      |
| Documentação de contexto (introdução, objetivo, justificativa, problema e público-alvo)     | Laura       |
| Criação de personas e histórias de usuários                                                 | Guilherme   |
| Levantamento de requisitos funcionais, não funcionais e restrições                          | Rodolfo     |
| Diagrama de casos de uso                                                                    | Abraão      |
| Esquematização da logo, visual da marca, matriz de rastreabilidade e arquitetura da solução | Thiago      |

### Prazo

- **Data de Conclusão**: `02-03-2025`

---

## Etapa 2: Desenvolvimento Backend

### Objetivo

Desenvolver a lógica de negócio e os serviços de backend do projeto.

### Ferramentas e Tecnologias

- Linguagem: `C# (.NET)`
- Banco de Dados: `MongoDB`
- Contêineres: `Docker`

### Tarefas Realizadas

| Tarefa                                                                     | Responsável |
| :------------------------------------------------------------------------- | :---------- |
| Permitir cadastro e login de usuários (clientes e chefs)                  | Carlos      |
| Permitir edição de perfis de clientes e chefs                             | Carlos      |
| Permitir que chefs cadastrem, editem e removam marmitas                   | Thiago      |
| Exibir cardápios dos chefs para os clientes                               | Thiago      |
| Permitir busca e uso de filtros para localizar chefs e marmitas           | Guilherme   |
| Permitir que o cliente faça pedidos com múltiplos itens e quantidades     | Abraão      |
| Exibir informações de pagamento após pedido                               | Rodolfo     |
| Gerenciar horário de funcionamento dos chefs                              | Laura       |
| Manter histórico e permitir avaliações de pedidos                         | Laura       |
| Permitir que o chef aceite ou recuse pedidos                              | Guilherme   |
| Cadastro de ofertas de tempo limitado                                     | Abraão      |
| Notificações em tempo real de atualizações dos pedidos                    | Rodolfo     |

### Outras Atividades Técnicas

| Atividade Técnica                                              | Responsável     |
| :------------------------------------------------------------- | :-------------- |
| Mapeamento inicial de classes                                  | Thiago, Rodolfo |
| Estruturação de CI/CD                                          | Thiago          |
| Estruturação de infraestrutura (Docker e configuração inicial) | Thiago          |
| Estruturação de ReplicaSets no MongoDB                         | Rodolfo         |
| Documentação da estrutura do backend                           | Rodolfo         |

### Prazo

- **Data de Conclusão**: `13-04-2025`

---

## Etapa 3: Desenvolvimento Web

### Objetivo

Desenvolver a interface web do projeto, garantindo uma experiência de usuário eficaz e responsiva.

### Tarefas Realizadas

| Tarefa                                                             | Responsável |
| :----------------------------------------------------------------- | :---------- |
| Tela de pedidos e ofertas especiais                                | Abraão      |
| Formulários de login e registro, e lógica de autenticação          | Carlos      |
| Tela de detalhes de pedidos                                        | Guilherme   |
| Tela de reviews do chef e tela de cronograma                       | Laura       |
| Notificações em tempo real com SignalR e tela de dashboard         | Rodolfo     |
| Tela de pratos e criação do wireframe                              | Thiago      |

### Outras Atividades Técnicas

| Atividade Técnica       | Responsável |
| :---------------------- | :---------- |
| Design UI/UX do projeto | Thiago      |

### Tecnologias Utilizadas

- **Frontend**: React, Tailwind CSS, shadcn/ui
- **Comunicação com APIs**: Axios
- **Testes de Interface**: Jest

### Prazo

- **Data de Conclusão**: `11-05-2024`

---

## Etapa 4: Desenvolvimento Mobile

### Objetivo

Desenvolver a aplicação mobile do projeto, adaptando as funcionalidades para dispositivos móveis.

### Tarefas Realizadas

| Tarefa                                                   | Responsável |
| :-------------------------------------------------------- | :---------- |
| Estruturação da base do React Native e tela de pedidos   | Abraão      |
| Tela de login, logout e registro                         | Carlos      |
| Página inicial e filtros                                 | Guilherme   |
| Página de detalhes dos pedidos (histórico)               | Rodolfo     |
| Tela de avaliação de pedidos                             | Laura       |
| Estruturação de CI/CD do projeto geral                   | Thiago      |

### Prazo

- **Data de Conclusão**: `01-06-2025`

---

## Etapa 5: Homologação e Apresentação da Solução Produzida

### Objetivo

Garantir que a solução desenvolvida esteja pronta para produção e apresentar o projeto às partes interessadas.

### Tarefas

- **Homologação**: Realizar testes finais com os stakeholders para validar a solução.
- **Correção de Bugs**: Corrigir quaisquer problemas encontrados durante a homologação.
- **Apresentação Final**: Preparar e conduzir a apresentação da solução final para os stakeholders.

### Responsáveis

- **Líder de Homologação**: Nome do líder
- **Gerente de Projeto**: Nome do gerente

### Prazo

- **Data de conclusão**: YYYY-MM-DD

---

## Comunicação e Colaboração

### Ferramentas de Comunicação

- **Slack**: Para comunicação diária e rápida.
- **Trello**: Para gerenciamento de tarefas e acompanhamento do progresso.
- **GitHub**: Para versionamento de código e revisão de pull requests.

### Reuniões Regulares

- **Reunião semanal**: Toda segunda-feira às 10h.
- **Reunião de revisão**: Ao final de cada etapa para revisar o progresso e ajustar o plano.

---
