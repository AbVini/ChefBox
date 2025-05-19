# Projeto de Interface

## Diagrama de Fluxo

Para a diagramação do fluxo de telas, foi utilizado o Mermaid, uma linguagem de marcação para diagramação de fluxos de processos, fluxos de dados, diagramas de entidade-relacionamento e diagramas de sequência.

```mermaid
flowchart TD
    Start((Início)) --> SplitUser{Tipo de Usuário}

    SplitUser -->|Chef - Web| ChefLogin[Tela de Login/Registro]
    ChefLogin --> ChefAuth{Autenticado?}
    ChefAuth -->|Não| ChefLogin
    ChefAuth -->|Sim| ChefDashboard[Dashboard do Chef]

    ChefDashboard --> ChefManageDishes[Cadastrar/Editar Pratos]
    ChefDashboard --> ChefManageOffers[Gerenciar Ofertas Especiais]
    ChefDashboard --> ChefManageOrders[Gerenciar Pedidos]
    ChefDashboard --> ChefProfile[Gerenciar Perfil]
    ChefDashboard --> ChefSchedule[Configurar Horário de Funcionamento]

    ChefManageOrders --> ChefOrderReceived[Receber Novo Pedido]
    ChefOrderReceived --> ChefDecision{Aceitar Pedido?}
    ChefDecision -->|Sim| ChefPrepare[Preparar Pedido]
    ChefDecision -->|Não| ChefReject[Rejeitar Pedido]
    ChefReject --> ChefNotifyReject[Notificar Cliente]
    ChefPrepare --> ChefDelivery[Marcar como 'Saiu para Entrega']
    ChefDelivery --> ChefPayment[Receber Pagamento]
    ChefPayment --> ChefComplete[Marcar Pedido como Entregue]
    ChefComplete --> ChefEnd((Fim do Fluxo do Chef))

    SplitUser -->|Cliente - Mobile| ClientLogin[Tela de Login/Registro]
    ClientLogin --> ClientAuth{Autenticado?}
    ClientAuth -->|Não| ClientLogin
    ClientAuth -->|Sim| ClientHome[Tela Inicial]

    ClientHome --> ClientSearch[Buscar Pratos/Chefs]
    ClientHome --> ClientFilters[Aplicar Filtros]
    ClientHome --> ClientViewProfile[Ver Perfil do Chef]
    ClientHome --> ClientHistory[Histórico de Pedidos]
    ClientHome --> ClientProfile[Gerenciar Perfil]

    ClientSearch --> ClientViewDish[Visualizar Detalhes do Prato]
    ClientViewDish --> ClientAddCart[Adicionar ao Carrinho]
    ClientAddCart --> ClientCart[Carrinho de Compras]
    ClientCart --> ClientCheckout[Finalizar Pedido]
    ClientCheckout --> ClientWait[Aguardar Confirmação do Chef]

    %% Interação entre os fluxos
    ClientWait --> ChefOrderReceived
    ChefNotifyReject --> ClientRejected[Pedido Rejeitado]
    ChefDelivery --> ClientTracking[Acompanhar Entrega]
    ClientTracking --> ClientReceive[Receber Pedido]
    ClientReceive --> ClientPay[Realizar Pagamento]
    ClientPay --> ChefPayment
    ClientPay --> ClientComplete[Pedido Completo]
    ClientComplete --> ClientRate[Avaliar Pedido]
    ClientRate --> ClientEnd((Fim do Fluxo do Cliente))
```

## Wireframes

### 1. Login - Acesso ao sistema

![login](https://github.com/user-attachments/assets/575459d3-5ef4-4358-b18c-8a8f812d6d12)

Tela para autenticação de usuários com campos para e-mail, senha e botão de acesso ao sistema.

---

### 2. Cadastro - Criação de conta para chefs

![cadastrar](https://github.com/user-attachments/assets/0b50b463-a67a-42e9-8bd0-1c9bdd83ab41)

Interface para registro de novos chefs com campos para informações pessoais e credenciais de acesso.

---

### 3. Dashboard - Visão geral do negócio

![dashboard](https://github.com/user-attachments/assets/b3023937-c715-4d1b-8a3f-149a59e0af3f)

Painel central que exibe métricas principais e resumo das atividades recentes do negócio.

---

### 4. Pedidos - Gerenciamento de pedidos

![pedidos](https://github.com/user-attachments/assets/669d3e49-0300-4556-a433-4f2b43de9000)

Lista de pedidos recebidos com informações essenciais e opções para gerenciamento.

---

### 5. Detalhes do Pedido - Informações completas

![detalhes-pedido](https://github.com/user-attachments/assets/aa215e87-1d0c-453e-82a6-3f3ef06d28da)

Visualização detalhada de um pedido específico com opções para aceitar, rejeitar ou entregar.

---

### 6. Pratos - Gerenciamento de cardápio

![pratos](https://github.com/user-attachments/assets/5f87c60f-52b0-4871-9662-2c8e2747095b)

Listagem de pratos disponíveis com opções para adicionar, editar ou remover itens do cardápio.

---

### 7. Cronograma - Horário de funcionamento

![cronograma](https://github.com/user-attachments/assets/195bff3b-4a52-442c-8ec5-ac70e355529c)

Configuração dos horários de operação para cada dia da semana.

---

### 8. Ofertas - Gerenciamento de promoções

![ofertas](https://github.com/user-attachments/assets/5e9df166-fcca-4f37-aacc-eca89c0b135d)

Interface para criação e gerenciamento de descontos e promoções para os pratos.

---

### 9. Pagamento - Configuração de métodos

![pagamento](https://github.com/user-attachments/assets/52239dd5-bc6e-4bad-af45-60ee5315e4a9)

Configuração das formas de pagamento aceitas pelo estabelecimento.

---

### 10. Avaliações - Feedback dos clientes

![avaliacoes](https://github.com/user-attachments/assets/1f733b0c-dde5-4fc1-8f22-64ee0757778c)

Visualização das avaliações e comentários dos clientes sobre os pratos.

---

### 11. Notificações - Central de alertas

![notificacoes](https://github.com/user-attachments/assets/095bdf55-fbae-49a5-bade-db85b5c58b82)

Lista de notificações e atualizações de pedidos para acompanhamento em tempo real.

---

### 12. Perfil - Informações do chef

![perfil](https://github.com/user-attachments/assets/55f51639-0adb-4be3-81d1-45af607136e8)

Gerenciamento dos dados pessoais e configurações da conta do chef.

## Mobile

### 1. Login - Acesso ao sistema

![Login](https://github.com/user-attachments/assets/615aca44-dddd-4952-a6e8-2b7229bf012f)

### 2. Cadastro - Criação de conta para clientes

![Cadastrar](https://github.com/user-attachments/assets/9616273d-02ce-4389-9032-caa0c748e5a9)

### 3. Cardápio - Listagem de chefs

![Cardapio](https://github.com/user-attachments/assets/700f437a-c977-4bdf-b1a0-07fab968fe9d)

### 4. Cardápio - Listagem de pratos do chef

![Pratos](https://github.com/user-attachments/assets/39a73b84-2669-4d25-879a-0c18638db3fc)

### 5. Pedidos - Histórico de pedidos

![Meus Pedidos](https://github.com/user-attachments/assets/4a802c7e-2fe0-481d-ab41-edfdedbffed9)

### 6. Avaliação de pedido

![Avaliacoes](https://github.com/user-attachments/assets/c94ca5d3-8bf8-4f28-b243-51a2d78fcaac)


