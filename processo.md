# processo.md — Acordo de trabalho do grupo

**Projecto:** Caderneta Digital do Coordenador de Turno
**Disciplina:** Engenharia de Software I — Lab #02 (ISPTEC, 2026/2027)
**Membros:** Mauro Martins · Rossana Bastos · Josemar Nzola

> Este ficheiro é o acordo de trabalho do grupo (enunciado, p. 12). Cada secção resulta de uma actividade da Parte I e é seguida durante todo o projecto. Sempre que mudarmos uma regra numa retrospectiva, actualizamos este ficheiro através de um pedido de integração.

---

## 1. Valores do grupo (Actividade 1)

*Fonte: Manifesto Ágil, agilemanifesto.org (2001).*

| Valor do Manifesto | Decisão concreta do grupo na Caderneta | O que continua a ter valor (lado direito) |
|---|---|---|
| **Indivíduos e interacções** mais do que processos e ferramentas | Quando uma issue bloqueia, falamos com o colega no mesmo dia (WhatsApp ou chamada) em vez de esperar pela reunião seguinte. | O GitHub Projects e o fluxo de PRs continuam obrigatórios: são a evidência do processo. |
| **Software em funcionamento** mais do que documentação abrangente | No fim de cada sprint mostramos uma versão a funcionar (etiqueta `sprint-N`), mesmo que pequena, em vez de entregar só documentos. | O documento de requisitos, os casos de uso e o README continuam a ser entregáveis (p. 7–8). |
| **Colaboração com o cliente** mais do que negociação de contratos | Em cada revisão da sprint enviamos ao coordenador de turno, no grupo de WhatsApp da turma ou na aula, uma demo curta (capturas ou vídeo de 1 a 2 minutos) e registamos o retorno no ficheiro da sprint; se não houver retorno, o PO representa o coordenador. | A lista de pedidos do coordenador (p. 4–5) e o produto mínimo continuam a ser o nosso compromisso. |
| **Responder à mudança** mais do que seguir um plano | Se o coordenador mudar uma prioridade, o PO reordena a lista do produto antes do planeamento seguinte; por exemplo, os pedidos rejeitados (agendar reuniões e notificações) voltam à lista se o coordenador os pedir numa revisão. | O planeamento de cada sprint e o calendário das 5 sprints continuam a orientar o trabalho. |

**Porque «mais do que» não significa «em vez de».** No exemplo do terceiro valor, mostrar o protótipo ao coordenador é mais importante do que discutir cláusulas do pedido, mas o pedido inicial não desaparece: os cinco módulos do produto mínimo continuam a ser obrigatórios. O Manifesto diz que os itens da esquerda valem mais, mas reconhece que os da direita também têm valor.

---

## 2. Equipa (Actividade 2)

*Fonte: The Scrum Guide 2020, secção «Scrum Team».*

| Membro | Responsabilidade | Tarefas concretas no projecto |
|---|---|---|
| Mauro Martins | Product Owner + Developer | Escreve e ordena as issues da lista do produto; fala com o coordenador de turno; aceita ou recusa itens na revisão; representa o coordenador quando não houver retorno (p. 18). Também programa. |
| Josemar Nzola | Scrum Master + Developer | Garante que os eventos acontecem e são registados no próprio dia; mantém o quadro e o limite de WIP; ajuda a remover impedimentos; conduz a retrospectiva. Também programa. |
| Rossana Bastos | Developer | Desenvolve, testa e revê código; actualiza as issues no quadro. |

Todos os membros são Developers, porque o enunciado exige que todos participem na análise, programação, testes e documentação (p. 7).

**Responsabilidades e papéis.** O Scrum Guide 2020 deixou de falar em «papéis» e passou a falar em **responsabilidades** (*accountabilities*). Um papel sugere um cargo fixo, com uma pessoa a «ser» Scrum Master. Uma responsabilidade é um conjunto de resultados pelos quais alguém responde, e a mesma pessoa pode acumular várias, como acontece no nosso grupo de três. O Guia também fala numa só Scrum Team, sem subequipas, e com a palavra «Developers» em vez de «Development Team».

---

## 3. Eventos (Actividade 3)

*Fonte: The Scrum Guide 2020, secção «Scrum Events». A nossa sprint tem 4 dias reais, o equivalente a 2 semanas simuladas (enunciado, p. 8–9).*

| Evento | Propósito | Quem participa | Duração máxima no Guia (sprint de 1 mês) | Duração escolhida pelo grupo | O que sai do evento |
|---|---|---|---|---|---|
| **Sprint** | Contém todos os outros eventos; produz um incremento | Toda a Scrum Team | Até 1 mês | 4 dias reais (2 semanas simuladas) | Incremento com etiqueta `sprint-N` |
| **Sprint Planning** | Definir porquê (Objectivo da Sprint), o quê (issues) e como | Toda a equipa | 8 horas | 45 min, no 1.º dia | Objectivo da Sprint e lista da sprint em `sprints/sprint-N.md` |
| **Daily Scrum** | Inspeccionar o progresso para o Objectivo e adaptar o plano | Developers | 15 min | Escrita: 3 linhas por membro, todos os dias | Entrada do dia em `sprints/sprint-N.md` |
| **Sprint Review** | Inspeccionar o incremento com o cliente e adaptar a lista do produto | Equipa + coordenador de turno | 4 horas | 30 min, no último dia | Demo enviada (com o URL da versão publicada), retorno registado, lista do produto actualizada |
| **Sprint Retrospective** | Melhorar a qualidade e a eficácia da equipa | Toda a equipa | 3 horas | 20 min, logo a seguir à revisão | Melhorias acordadas e revisão do «Desafio a vigiar» |

**Justificação das durações e adaptações.**
- O Guia diz que os eventos de sprints mais curtas são normalmente mais curtos. A nossa sprint tem cerca de 1/7 de um mês, por isso reduzimos as durações na mesma proporção.
- **Reunião diária escrita:** o enunciado permite esta adaptação (p. 9). Os três membros nem sempre estão juntos, e o texto fica com data no GitHub, o que prova que o evento aconteceu nesse dia (p. 17).
- **Prazo da reunião diária:** cada membro escreve as suas 3 linhas até às 23h59 de cada dia da sprint; o Scrum Master junta-as num único PR nesse mesmo dia.
- **Revisão e retrospectiva na mesma sessão:** também é permitido (p. 9), desde que cada uma cumpra o seu propósito. Fazemos primeiro a revisão, centrada no produto, e depois a retrospectiva, centrada no processo, em blocos separados no ficheiro da sprint.

---

## 4. Objectivo do Produto e Definição de Pronto (Actividade 4)

*Fonte: The Scrum Guide 2020, secção «Scrum Artifacts».*

**Objectivo do Produto**
> Dar aos coordenadores de turno de uma escola de ensino médio industrial uma caderneta digital única, usável no computador e no telemóvel, para registar e consultar turmas, alunos, ocorrências e medidas, e o histórico de cada aluno, substituindo os cadernos e as folhas dispersas.

**Objectivo da Sprint 1**
> Ter o projecto montado, com repositório, quadro e lista do produto, e uma primeira versão da aplicação, a funcionar localmente e publicada na Vercel com a base de dados alojada, em que o utilizador entra com palavra-passe e vê apenas o menu do seu perfil (HU01) e o administrador cria utilizadores e atribui-lhes um perfil (HU02).

**Definição de Pronto** — um item só está «Pronto» quando:
1. cumpre todos os critérios de aceitação da issue;
2. está num ramo próprio, num PR que fecha a issue com `Closes #n`;
3. foi revisto e aprovado por outro membro;
4. foi juntado à `main` e a aplicação continua a executar localmente segundo o README;
5. funciona no computador e no telemóvel (ecrã estreito);
6. cumpre os pontos de acessibilidade do enunciado (p. 6): contraste, etiquetas nos campos, uso só com teclado e mensagens de erro claras;
7. usa apenas dados fictícios (Lei n.º 22/11, p. 7);
8. tem a documentação actualizada (README ou manual) quando muda o comportamento visível;
9. está publicado na Vercel e funciona no URL público, com os dados a persistir na base de dados alojada (p. 18, p. 21).

**Porque cada artefacto tem um compromisso.** O Guia associa um compromisso a cada artefacto para dar transparência e foco: à **Lista do Produto** corresponde o **Objectivo do Produto**, à **Lista da Sprint** o **Objectivo da Sprint** e ao **Incremento** a **Definição de Pronto**. Cada compromisso é a medida contra a qual se avalia o progresso do artefacto.

**Item que não cumpre a Definição de Pronto.** Segundo o Guia, um item que não cumpre a Definição de Pronto não pode ser libertado nem apresentado na revisão como parte do incremento. Volta para a lista do produto para ser considerado mais tarde.

---

## 5. Regras do quadro (Actividade 5)

*Fontes: The Kanban Guide (2020); GitHub Docs, «Customizing the board layout».*

**As três práticas do Kanban e onde aparecem no quadro**

| Prática | Como aparece no nosso GitHub Projects |
|---|---|
| Definir e visualizar o fluxo de trabalho | Colunas abaixo, cada uma com uma regra de entrada; limite de WIP visível na coluna «Em curso». |
| Gerir activamente os itens no fluxo | Na reunião diária olhamos primeiro para os itens mais antigos em «Em curso» e «Em revisão»; não começamos trabalho novo se o WIP estiver no limite. |
| Melhorar o fluxo | Em cada retrospectiva usamos as medidas de fluxo (secção 7) para mudar uma regra do quadro ou do processo. |

**Fluxo (colunas)**

| Coluna | Significa que o item… |
|---|---|
| Lista do produto | foi identificado mas ainda não foi escolhido para a sprint. |
| Pronto para começar | foi escolhido no planeamento e tem critérios de aceitação claros. |
| Em curso (WIP ≤ 3) | tem um responsável e um ramo aberto. |
| Em revisão | tem um PR aberto e aguarda revisão de outro membro. |
| Concluído | cumpre a Definição de Pronto (PR juntado e a issue fechada). |

**Justificação do limite de WIP = 3.** Somos três Developers. Com no máximo um item em curso por pessoa, cada um termina antes de começar outro, o que reduz o tempo de ciclo e evita trabalho parado. Se um item ficar bloqueado, a prioridade passa a ser desbloqueá-lo ou revê-lo, não começar outro. Revemos este limite nas retrospectivas.

<img width="612" height="283" alt="quadro-sprint0" src="https://github.com/user-attachments/assets/855207f1-afab-4ef2-be3f-6da976ad11c7" />

---

## 6. Desafio a vigiar (Actividade 6)

*Fonte: AHMAD, M. O.; MARKKULA, J.; OIVO, M. Kanban in software development: A systematic literature review. SEAA 2013.*

**Desafios relatados no estudo** (confirmados na apresentação dos autores, slide 10 «Challenges»):
1. falta de experiência e de formação no uso do Kanban («Lack of specialized skills and training»);
2. cultura organizacional e dificuldade em mudar a forma de trabalhar («Hard to change organizational culture and philosophy»).
O estudo também refere melhor qualidade, entregas mais consistentes e menos defeitos reportados pelos clientes.

**Desafios relatados no estudo:** Os mais citados nesta linha de investigação são:
1. falta de experiência e de formação no uso do Kanban;
2. cultura organizacional e dificuldade em mudar a forma de trabalhar.

**Desafio que esperamos enfrentar:** falta de experiência com o Kanban. Nenhum de nós usou o GitHub Projects com limites de WIP e medidas de fluxo num projecto real, e existe o risco de o quadro servir só de lista de tarefas, sem gerir o fluxo.

**O que vamos fazer para o reduzir:**
- todos lemos o Kanban Guide antes da Sprint 1;
- o Scrum Master verifica o quadro todos os dias, na reunião diária;
- calculamos as medidas de fluxo no fim de cada sprint e discutimo-las na retrospectiva.

> **Revisão nas retrospectivas** (actualizar em cada sprint)
> - Sprint 1: …
> - Sprint 2: …
> - Sprint 3: …
> - Sprint 4: …
> - Sprint 5: …

---

## 7. Como combinamos o Scrum e o Kanban (Actividade 7)

*Fontes: The Kanban Guide for Scrum Teams; The Scrum Guide 2020; The Kanban Guide.*

| Aspecto | Scrum | Kanban |
|---|---|---|
| Ritmo das entregas | Sprints de duração fixa; incremento pelo menos no fim de cada sprint | Fluxo contínuo; entrega quando o item termina |
| Responsabilidades | Product Owner, Scrum Master e Developers | Não define responsabilidades obrigatórias |
| Mudanças a meio do ciclo | O Objectivo da Sprint mantém-se; o âmbito pode ser renegociado com o PO | Itens podem entrar a qualquer momento, se houver capacidade dentro do WIP |
| Medidas | Progresso para o Objectivo da Sprint e do Produto | WIP, débito, idade dos itens e tempo de ciclo |

**A nossa combinação.**
- **Do Scrum:** as responsabilidades, as 5 sprints de duração fixa, os cinco eventos, os três artefactos e os seus compromissos.
- **Do Kanban:** o quadro com o fluxo visível, o limite de WIP e as quatro medidas de fluxo.
- **Medidas de fluxo nos eventos do Scrum:**
  - *Reunião diária:* vemos a **idade dos itens em curso**; um item com mais de 2 dias reais em «Em curso» é discutido primeiro.
  - *Planeamento:* usamos o **débito** da sprint anterior para decidir quantas issues escolher.
  - *Retrospectiva:* comparamos o **tempo de ciclo** e o **WIP máximo** com a sprint anterior para escolher uma melhoria.

### Ferramentas

| Ferramenta | Para quê | Evidência de uso |
|---|---|---|
| Git | Histórico do código, ramos e etiquetas `sprint-N` | `git log --oneline --graph` |
| GitHub | Repositório, issues, PRs e revisões | Links dos PRs por membro |
| GitHub Projects | Quadro Kanban, campo de iteração e vistas | Imagens do quadro no fim de cada sprint |
| WhatsApp | Contacto com o coordenador e demos | Capturas das demos e do retorno |
| Vercel | Publicação online da aplicação, actualizada no fim de cada sprint (p. 6, p. 18) | URL da versão publicada e imagens do painel de deploys |
| Base de dados PostgreSQL alojada no Neon | Guardar os dados de forma persistente na versão publicada, porque na Vercel o sistema de ficheiros é só de leitura e `/tmp` perde os dados (p. 6) | Imagem das tabelas e dados fictícios a persistir após novo deploy |
| Figma | Protótipo da interface (entregável 4, p. 8), feito antes de programar cada ecrã | Link do protótipo e imagens dos ecrãs |

Regra do enunciado (p. 6): cada ferramenta adicional tem de funcionar, ser usada por todos e ter evidência no relatório.

---

## 8. Regras de uso da IA (Actividade 8)

*Fontes: enunciado, p. 3–4; The Scrum Guide 2020.*

1. Tudo o que a IA disser sobre Scrum, Kanban ou Git é verificado no guia oficial correspondente antes de entrar no repositório ou no relatório.
2. **Código gerado com IA:** só entra por PR, como qualquer outro código, e o revisor confirma que o autor o sabe explicar.
3. **Texto gerado com IA:** é revisto por quem o vai assinar, e as afirmações sobre as fontes são confirmadas.
4. Registamos cada uso relevante na tabela abaixo (exigida no relatório, p. 3).
5. As issues, os ramos, as revisões e os registos das sprints são feitos por nós e ficam no GitHub (p. 4).

| Data | Ferramenta | Finalidade | Parte do trabalho | Verificado em |
|---|---|---|---|---|
| 23/12/2026 | Claude (Anthropic) | Rascunho do processo.md, do documento de requisitos, das issues e do diagrama de casos de uso | Parte I (act. 1 a 8) e act. 10 | Scrum Guide 2020, Kanban Guide, enunciado do Lab #02 |
| 23/12/2026 | Gemini (Google) | Pergunta da act. 8 sobre papéis e eventos do Scrum | Act. 8 | Scrum Guide 2020 |

**Verificação da act. 8**
- **Ferramenta:** Gemini (Google)
- **Data:** 23/12/2026
- **Pergunta:** «Quais são os papéis do Scrum e os seus eventos?»
- **Resposta obtida (resumo fiel; texto completo no Anexo do relatório):**

> **Papéis (responsabilidades):** Product Owner — maximizar o valor do produto, gerir e priorizar o Product Backlog («no contexto da vossa equipa: Rossana»); Scrum Master — garantir que o Scrum é compreendido e aplicado, remover impedimentos, facilitar os eventos («Josemar»); Developers — construir e entregar um Incremento utilizável em cada Sprint («Mauro»).
>
> **Eventos:** 1. Sprint (até 1 mês, «costuma ser 1 a 4 semanas»); 2. Sprint Planning (8 h); 3. Daily Scrum (15 min, «adaptar o plano do dia»); 4. Sprint Review (4 h); 5. Sprint Retrospective (3 h). O Sprint é o evento contentor dos outros quatro.
>
> **Dica:** os artefactos são Product Backlog, Sprint Backlog e Incremento.

**Análise com base no Scrum Guide 2020**

| O que a IA disse | O que diz o Scrum Guide 2020 / o nosso projecto | Secção do Guia | Tipo |
|---|---|---|---|
| Usa «papéis» como termo principal e «responsabilidades» só entre parênteses | O Guia 2020 usa apenas «responsabilidades» (*accountabilities*) | Scrum Team | Termo desactualizado |
| Atribui o PO à Rossana e põe só o Mauro como Developer | No nosso grupo o PO é o Mauro; e todos os que criam o Incremento são Developers, incluindo o PO e o SM quando programam | Scrum Team | Erro (informação inventada) |
| Daily Scrum serve para «adaptar o plano do dia» | Serve para inspeccionar o progresso para o Objectivo da Sprint e adaptar a Lista da Sprint (Sprint Backlog) | Daily Scrum | Imprecisão |
| Lista os 3 artefactos sem os compromissos | Cada artefacto tem um compromisso: Objectivo do Produto, Objectivo da Sprint e Definição de Pronto | Scrum Artifacts | Omissão |
| Scrum Master «garante que o Scrum é compreendido e aplicado» | Responde também pela eficácia da Scrum Team | Scrum Master | Omissão |
| Sprint «costuma ser 1 a 4 semanas» | O Guia só diz «um mês ou menos» | The Sprint | Informação fora do Guia |

**Conclusão:** a resposta acerta nos cinco eventos e nas durações máximas, mas usa um termo desactualizado, omite os compromissos introduzidos no Guia 2020 e **inventou a distribuição de papéis do nosso grupo**. Isto confirma a regra 1 desta secção: tudo o que a IA diz é verificado no guia oficial antes de entrar no repositório ou no relatório.
