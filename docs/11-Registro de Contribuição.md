# Documentação do Projeto de Trabalho em Equipe

## Visão Geral

<div align="justify">

Este documento detalha as etapas e responsabilidades do trabalho em equipe para o desenvolvimento do projeto **ChefBox**.  
O ChefBox é uma plataforma que conecta clientes a chefs independentes, oferecendo uma alternativa acessível e personalizada para alimentação saudável e caseira.

O projeto está dividido em etapas, com prazos, tarefas e responsáveis definidos. Todos os membros participaram ativamente, conforme as práticas de gestão de tempo estabelecidas, registrando início e término de suas atividades.

</div>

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

| ID    | Descrição do Requisito                                                | Prioridade | Responsável |
| :---- | :-------------------------------------------------------------------- | :--------- | :---------- |
| RF-01 | Permitir cadastro e login de usuários (clientes e chefs)              | Alta       | Carlos      |
| RF-02 | Permitir edição de perfis de clientes e chefs                         | Média      | Carlos      |
| RF-03 | Permitir que chefs cadastrem, editem e removam marmitas               | Alta       | Thiago      |
| RF-04 | Exibir cardápios dos chefs para os clientes                           | Alta       | Thiago      |
| RF-05 | Permitir busca e uso de filtros para localizar chefs e marmitas       | Média      | Guilherme   |
| RF-06 | Permitir que o cliente faça pedidos com múltiplos itens e quantidades | Alta       | Abraão      |
| RF-07 | Exibir informações de pagamento após pedido                           | Média      | Rodolfo     |
| RF-08 | Gerenciar horário de funcionamento dos chefs                          | Baixa      | Laura       |
| RF-09 | Manter histórico e permitir avaliações de pedidos                     | Alta       | Laura       |
| RF-10 | Permitir que o chef aceite ou recuse pedidos                          | Alta       | Guilherme   |
| RF-11 | Cadastro de ofertas de tempo limitado                                 | Baixa      | Abraão      |
| RF-12 | Notificações em tempo real de atualizações dos pedidos                | Alta       | Rodolfo     |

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

### Tarefas

- **Desenvolvimento Frontend**: Criar a interface de usuário utilizando as tecnologias web escolhidas (React, Tailwind CSS, shadcn/ui, Axios).
- **Integração com Backend**: Integrar o frontend com as APIs desenvolvidas na etapa anterior.
- **Testes de Interface**: Realizar testes de usabilidade e interface com Jest para assegurar a qualidade da aplicação web.

### Responsáveis

- **Desenvolvedor Frontend**:
  - **Abraão**: _Tela de pedidos_ e _ofertas especiais_
  - **Carlos**: Formulários de _login_ e _registro_, e lógica de autenticação
  - **Guilherme**: _Tela de detalhes de pedidos_
  - **Laura**: Tela de _reviews_ do chef e tela de _cronograma_
  - **Rodolfo**: Notificações em tempo real com SignalR e _tela de dashboard_
  - **Thiago**: _Tela de pratos_ e criação do _wireframe_
- **Designer UI/UX**: Thiago

### Prazo

- **Data de conclusão**: 2024-05-11

---

## Etapa 4: Desenvolvimento Mobile

### Objetivo

Desenvolver a aplicação mobile do projeto, adaptando as funcionalidades para dispositivos móveis.

### Tarefas

- **Desenvolvimento Mobile**: Implementar a versão mobile do projeto para Android e iOS.
- **Integração com Backend**: Garantir que a aplicação mobile se comunique corretamente com o backend.
- **Testes em Dispositivos**: Realizar testes em diferentes dispositivos móveis para assegurar compatibilidade e desempenho.

### Responsáveis

- **Desenvolvedor Mobile**: Nome do desenvolvedor
- **QA Mobile**: Nome do engenheiro de qualidade

### Prazo

- **Data de conclusão**: YYYY-MM-DD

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
