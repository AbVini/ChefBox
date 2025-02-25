# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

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

### 4. Carlos Lima – O Atleta  ![Persona Caio]()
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

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|Mariana | Encontrar chefs que ofereçam refeições saudáveis e balanceadas | Se alimentar bem sem perder tempo cozinhando |
|João | Criar um perfil detalhado com fotos, descrição e cardápio | Clientes conhecerem o seu trabalho e contratar seus serviços |
|Gabriela | Oferecer pratos caseiros a preços acessíveis | Complementar minha renda sem sair de casa |
|Carlos | Contratar chefs especializados em dietas esportivas | Manter sua alimentação alinhada com seus treinos |

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

<strong>Crie no mínimo 12 Requisitos funcionais, 6 não funcionais e 3 restrições</strong>
<strong>Cada aluno será responsável pela execução completa (back, web e mobile) de pelo menos 2 requisitos que será acompanhado pelo professor</strong>
### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade | Responsável |
|------|-----------------------------------------|----|----|
|RF-001| Permitir que o usuário cadastre tarefas | ALTA | Pedro |
|RF-002| Emitir um relatório de tarefas no mês   | MÉDIA | João |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001| O sistema deve ser responsivo para rodar em um dispositivos móvel | MÉDIA | 
|RNF-002| Deve processar requisições do usuário em no máximo 3s |  BAIXA | 

Com base nas Histórias de Usuário, enumere os requisitos da sua solução. Classifique esses requisitos em dois grupos:

- [Requisitos Funcionais
 (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
 correspondem a uma funcionalidade que deve estar presente na
  plataforma (ex: cadastro de usuário).
- [Requisitos Não Funcionais
  (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
  correspondem a uma característica técnica, seja de usabilidade,
  desempenho, confiabilidade, segurança ou outro (ex: suporte a
  dispositivos iOS e Android).
Lembre-se que cada requisito deve corresponder à uma e somente uma
característica alvo da sua solução. Além disso, certifique-se de que
todos os aspectos capturados nas Histórias de Usuário foram cobertos.

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |

Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)

## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Casos de Uso”.

> **Links Úteis**:
> - [Criando Casos de Uso](https://www.ibm.com/docs/pt-br/elm/6.0?topic=requirements-creating-use-cases)
> - [Como Criar Diagrama de Caso de Uso: Tutorial Passo a Passo](https://gitmind.com/pt/fazer-diagrama-de-caso-uso.html/)
> - [Lucidchart](https://www.lucidchart.com/)
> - [Astah](https://astah.net/)
> - [Diagrams](https://app.diagrams.net/)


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

