# Sprint 2

**Datas:** 24/12/2026 a 27/12/2026 (semanas simuladas 3 e 4)
**Scrum Master:** Josemar Nzola · **Product Owner:** Mauro Martins · **Developers:** Mauro Martins, Josemar Nzola, Rossana Bastos

O planeamento foi feito a 26/12, 3.º dia da sprint.

---

## 1. Planeamento — 26/12/2026

**Participantes:** Mauro, Josemar, Rossana
**Duração:** 38 min

### Objectivo da Sprint
Ter a primeira versão da aplicação a funcionar localmente e publicada na Vercel, ligada à base de dados no Neon, em que o utilizador entra com palavra-passe e vê apenas o menu do seu perfil (HU01).

### Issues escolhidas

| Issue | Título | Responsável | Revisor |
|---|---|---|---|
| #19 | TEC01 — Configurar projecto, base de dados e publicação | Josemar | Mauro |
| #2 | HU01 — Autenticação por palavra-passe | Mauro | Josemar |
| #20 | DOC01 — Rever secções 3 e 7 do processo.md | Josemar | Rossana |
| #21 | DOC02 — Rever secções 2 e 6 do processo.md | Rossana | Josemar |

A HU02 fica para a Sprint 3.

### Plano

| Issue | Tarefas |
|---|---|
| TEC01 | Projecto Next.js; PostgreSQL no Neon com Prisma; tabelas Utilizador e Perfil; dados fictícios com um utilizador por perfil; publicação na Vercel; instruções de instalação no README |
| HU01 | Página de entrada; verificação da palavra-passe com bcrypt; sessão; protecção das páginas por perfil; botão «Sair» |
| DOC01 | Prazo da reunião diária (secção 3); Neon na tabela de ferramentas (secção 7) |
| DOC02 | Confirmar os papéis (secção 2); confirmar os desafios no artigo de Ahmad et al. (secção 6) |

---

## 2. Reuniões diárias

### Dia 1 — 24/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Nenhuma actividade registada | — | — |
| Josemar | Nenhuma actividade registada | — | — |
| Rossana | Nenhuma actividade registada | — | — |

### Dia 2 — 25/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Nenhuma actividade registada | — | — |
| Josemar | Nenhuma actividade registada | — | — |
| Rossana | Nenhuma actividade registada | — | — |

### Dia 3 — 26/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Participei no planeamento; criei as issues TEC01 (#19), DOC01 (#20) e DOC02 (#21); organizei o quadro para a Sprint 2 | Rever o PR da TEC01 e começar a HU01 | Nenhum |
| Josemar | Participei no planeamento da Sprint 2 | Fazer a TEC01 (#19) e a DOC01 (#20) | Nenhum |
| Rossana | Participei no planeamento da Sprint 2 | Fazer a DOC02 (#21) e rever o PR da DOC01 | Nenhum |

### Dia 4 — 27/12/2026
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Fiz a HU01 (#2): página de entrada e áreas por perfil; revi a TEC01, a DOC01 e a DOC02; gravei o vídeo da demo | Planeamento da Sprint 3 (HU02) | Nenhum |
| Josemar | Fiz a TEC01 (#19): projecto, base de dados no Neon e publicação na Vercel; actualizei o README; fiz a DOC01 (#20); revi a HU01 | Planeamento da Sprint 3 | Nenhum |
| Rossana | Fiz a DOC02 (#21): confirmei os desafios do Kanban na fonte | Participar no planeamento da Sprint 3, amanhã | Nenhum |

---

## 3. Revisão da Sprint — 27/12/2026

**Participantes:** Mauro, Josemar, Rossana
**Duração:** não registada

| Issue | Estado | Cumpre a Definição de Pronto? |
|---|---|---|
| #19 TEC01 | Concluída (PR #24) | Sim, com uma falha de processo: o PR #24 foi juntado antes da aprovação; o Mauro reviu-o e aprovou-o depois do merge |
| #2 HU01 | Concluída (PR #26) | Sim — entrada com palavra-passe e áreas por perfil, testadas com os 3 utilizadores fictícios |
| #20 DOC01 | Concluída | Sim — as alterações às secções 3 e 7 estão no `processo.md` |
| #21 DOC02 | Concluída (PR #27) | Sim — revista pelo Mauro (o revisor planeado era o Josemar) |

**O que foi demonstrado:** entrada com palavra-passe, mensagem de erro, área do coordenador, «Não tem permissão» ao abrir a área do administrador e «Sair».

**Demonstração ao coordenador:** gravámos um vídeo da aplicação publicada. Não havia coordenador disponível, porque o trabalho decorreu fora do calendário lectivo; o PO, Mauro Martins, avaliou o incremento em sua representação.

**Alterações à lista do produto:** nenhuma. A HU02 é o primeiro item da Sprint 3.

**Versão publicada:** https://caderneta-cordenador.vercel.app/

---

## 4. Retrospectiva — 27/12/2026

**Participantes:** Mauro, Josemar, Rossana
**Duração:** não registada

**Melhorias da Sprint 1:**
1. Eventos registados por PR no próprio dia: cumprido em parte. O planeamento (PR #22) e as reuniões diárias dos dias 3 e 4 (PR #23 e #28) entraram no próprio dia, mas o planeamento só foi feito no 3.º dia da sprint.
2. Nada directamente na `main`: cumprido. Todas as alterações da sprint entraram por PR.

**O que correu bem:**
- A aplicação ficou publicada e ligada à base de dados, com a entrada por perfil a funcionar.
- As 4 issues da sprint foram concluídas.
- Os três membros têm contribuições e revisões registadas no GitHub.

**O que correu mal:**
- O planeamento atrasou-se e a sprint ficou com 2 dias de trabalho.
- O PR da TEC01 (#24) foi juntado antes da aprovação; a revisão só foi feita depois do merge.
- O revisor da DOC02 mudou em relação ao planeado.
- A instalação das dependências demorou 27 minutos.

**Melhorias para a Sprint 3:**
1. O planeamento é feito e registado na manhã do 1.º dia da sprint.
2. Nenhum PR é juntado sem a aprovação («Approve») de outro membro; o Scrum Master confirma antes do merge.

**Desafio a vigiar** (falta de experiência com o Kanban): melhorou. Nesta sprint todas as issues passaram por «Em curso» e «Concluído», e o quadro foi actualizado ao longo do dia.

---

## 5. Contribuições e revisões

| Membro | Contribuições (PR) | Revisões |
|---|---|---|
| Mauro | HU01 (#26) | DOC02 (#27), README (#25), TEC01 (#24, depois do merge) |
| Josemar | TEC01 (#24), README (#25), planeamento (#22), reunião diária do Dia 3 (#23), reunião diária do Dia 4 (#28), DOC01 | HU01 (#26) |
| Rossana | DOC02 (#27) | Reunião diária do Dia 4 (#28) |

---

## 6. Medidas de fluxo

| Medida | Valor | Como foi calculada |
|---|---|---|
| Trabalho em curso (máximo) | 2 | HU01 e DOC02 estiveram em «Em curso» ao mesmo tempo, na noite de 27/12 |
| Débito | 4 | Issues que chegaram a «Concluído»: TEC01, HU01, DOC01, DOC02 |
| Idade do item mais antigo em curso | 0 | Nenhum item ficou em curso no fim da sprint |
| Tempo de ciclo | TEC01: 1 dia · HU01: menos de 1 dia · DOC02: menos de 1 dia | Da entrada em «Em curso» à chegada a «Concluído» |

**Interpretação:** o débito passou de 0 (Sprint 1) para 4. Com 2 dias de trabalho concluímos 4 itens; na Sprint 3, com 4 dias, escolhemos entre 3 e 5 itens.
