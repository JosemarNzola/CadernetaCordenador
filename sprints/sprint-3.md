# Sprint 3

**Datas:** 28/12/2026 a 31/12/2026 (semanas simuladas 5 e 6)
**Scrum Master:** Josemar Nzola · **Product Owner:** Mauro Martins · **Developers:** Mauro Martins, Josemar Nzola, Rossana Bastos

---

## 1. Planeamento — 28/12/2026

**Participantes:** Mauro, Josemar, Rossana
**Duração:** 35 min

### Objectivo da Sprint
O administrador gere utilizadores e turmas, e o coordenador regista e pesquisa os alunos de cada turma.

### Issues escolhidas

| Issue | Título | Responsável | Revisor |
|---|---|---|---|
| #3 | HU02 — Gerir utilizadores e perfis | Josemar | Mauro |
| #4 | HU03 — Gerir turnos, cursos, classes e turmas | Mauro | Rossana |
| #5 | HU04 — Registar e pesquisar alunos | Rossana | Josemar |
| #30 | DOC03 — Relatório de testes da HU01 no README | Rossana | Mauro |

Na Sprint 2 concluímos 4 itens em 2 dias de trabalho. Com 4 dias, escolhemos 4 itens, três deles de código, para que todos os membros programem.

A melhoria encontrada nos testes da DOC03 (mostrar ou esconder a palavra-passe) vai ser registada como HU16 na lista do produto, para uma próxima sprint.

### Plano

| Issue | Tarefas | Depende de |
|---|---|---|
| HU02 | Página «Utilizadores» (só Administrador): lista, criação, edição e desactivação; nome de utilizador único; palavra-passe inicial cifrada com bcrypt | — |
| HU03 | Tabelas Turno, Curso, Classe e Turma; páginas de criação, edição e lista (só Administrador); impedir apagar uma turma com alunos | — |
| HU04 | Tabela Aluno; registo com número de processo único, nome, data de nascimento, sexo e turma; pesquisa por nome ou número e filtro por turma (Coordenador) | HU03 |
| DOC03 | Executar os testes de aceitação e de acessibilidade da HU01 na versão publicada e registar os resultados no README | — |

**Ordem:** a HU02, a HU03 e a DOC03 começam no Dia 1. A HU04 começa quando a HU03 estiver juntada à `main`.

### Regras desta sprint
1. O planeamento é registado no 1.º dia.
2. Nenhum PR é juntado sem a aprovação de outro membro.
3. Quem não puder rever avisa no grupo, e o Scrum Master reatribui a revisão no mesmo dia.

---

## 2. Reuniões diárias

### Dia 1 — 28/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Criei a issue DOC03 (#30); participei no planeamento; revi a DOC03, o planeamento e a HU02 | Fazer a HU03 (#4) | Nenhum |
| Josemar | Participei no planeamento; submeti o planeamento; organizei o quadro; fiz e testei a HU02 (#3) | Rever a HU04 quando estiver pronta | Nenhum |
| Rossana | Participei no planeamento; executei os testes da HU01 e escrevi o relatório no README (DOC03, #30) | Criar a issue HU16; rever a HU03 e começar a HU04 (#5) depois da HU03 | Nenhum |

### Dia 2 — 29/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Com apoio do Claude, criei as tabelas da HU03 (Turno, Curso, Classe e Turma) na base de dados | Enviar e testar a HU03 | Nenhum |
| Josemar | Nenhuma actividade registada | — | — |
| Rossana | Nenhuma actividade registada | — | — |

### Dia 3 — 30/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Juntei os PRs pendentes do Dia 1; enviei a HU03 (#4) e testei-a na Preview (T14 a T22) | Rever a HU04 e preparar o fecho da sprint | Nenhum |
| Josemar | Registei as reuniões diárias dos Dias 2 e 3 | Rever a HU04 | Nenhum |
| Rossana | Revi e juntei a HU03 | Fazer a HU04 (#5) | Nenhum |

### Dia 4 — 31/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Revi o registo do fecho da sprint | Planeamento da Sprint 4 | Nenhum |
| Josemar | Testei a HU04 na Preview (T23 a T28), revi-a e juntei-a | Planeamento da Sprint 4 | Nenhum |
| Rossana | Enviei a HU04 (#5) e abri o PR | Planeamento da Sprint 4 | Nenhum |

---

## 3. Revisão da Sprint — 31/12/2026

**Participantes:** Mauro, Josemar, Rossana
**Duração:** 35 min

| Issue | Estado | Cumpre a Definição de Pronto? |
|---|---|---|
| #3 HU02 | Concluída | Sim — testada (T8 a T13) e revista pelo Mauro |
| #4 HU03 | Concluída | Sim — testada (T14 a T22) e revista pela Rossana |
| #5 HU04 | Concluída | Sim — testada pelo Josemar (T23 a T28) e revista por ele |
| #30 DOC03 | Concluída | Sim — relatório de testes da HU01 no README |

**O que foi demonstrado:** gestão de utilizadores (criar, editar, desactivar), estrutura da escola (turnos, cursos, classes e turmas) e registo e pesquisa de alunos por turma, na versão publicada.

**Demonstração ao coordenador:** não havia coordenador disponível, porque o trabalho decorreu fora do calendário lectivo; o PO, Mauro Martins, avaliou o incremento em sua representação.

**Alterações à lista do produto:** foi acrescentada a HU16 (mostrar ou esconder a palavra-passe), encontrada nos testes da DOC03. Os testes da HU03 e da HU04 e o manual do utilizador foram acrescentados ao README.

**Versão publicada:** https://caderneta-cordenador.vercel.app/

---

## 4. Retrospectiva — 31/12/2026

**Participantes:** Mauro, Josemar, Rossana
**Duração:** 42 min

**Melhorias da Sprint 2:**
1. Planeamento registado no 1.º dia: cumprido.
2. Nenhum PR juntado sem aprovação: cumprido.

**O que correu bem:**
- As 4 issues da sprint foram concluídas, e o objectivo da sprint foi cumprido.
- Cada história foi testada na versão de teste (Preview) antes do merge.
- Os três membros programaram nesta sprint.

**O que correu mal:**
- No Dia 2 (29/12) quase não houve trabalho, e a HU03 e a HU04 ficaram para os dois últimos dias.
- As reuniões diárias dos Dias 2 e 3 foram registadas juntas, no Dia 3.
- A HU04 foi testada pelo próprio revisor, e não pela autora.
- A etiqueta `sprint-1` só foi criada a 27/12/2026, depois do fim da Sprint 1.

**Melhorias para a Sprint 4:**
1. Cada membro faz pelo menos uma tarefa por dia, e a reunião diária é registada todos os dias, mesmo que diga «sem trabalho».
2. Quem escreve a história também a testa na Preview, antes de pedir a revisão.

**Desafio a vigiar** (falta de experiência com o Kanban): melhorou. O quadro foi usado para gerir o fluxo, e a HU04 só começou depois de a HU03 estar concluída, como previsto.

---

## 5. Contribuições e revisões

| Membro | Contribuições | Revisões |
|---|---|---|
| Mauro | HU03, issue DOC03 | HU02, DOC03, planeamento, reuniões diárias |
| Josemar | HU02, planeamento, reuniões diárias, README (testes e manual) | HU04 |
| Rossana | DOC03, HU04, issue HU16 | HU03, reunião diária do Dia 1 |

---

## 6. Medidas de fluxo

| Medida | Valor | Como foi calculada |
|---|---|---|
| Trabalho em curso (máximo) | 2 | HU02 e DOC03 estiveram em «Em curso» ao mesmo tempo, a 28/12 |
| Débito | 4 | HU02, HU03, HU04 e DOC03 chegaram a «Concluído» |
| Idade do item mais antigo em curso | 0 | Nenhum item ficou em curso no fim da sprint |
| Tempo de ciclo | HU02: menos de 1 dia · HU03: menos de 1 dia · HU04: menos de 1 dia | Da entrada em «Em curso» à chegada a «Concluído» |

**Interpretação:** o débito manteve-se em 4, como na Sprint 2, mas com 4 dias em vez de 2, porque o Dia 2 quase não teve trabalho. Na Sprint 4 escolhemos de novo 4 itens, e o objectivo é distribuir o trabalho por todos os dias.
