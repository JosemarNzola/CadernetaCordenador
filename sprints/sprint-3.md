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
