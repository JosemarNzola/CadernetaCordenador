# Sprint 1

**Duração:** 4 dias reais = semanas simuladas 1 e 2 (enunciado, p. 8–9)
**Datas reais:** de 20/12/2026 a 23/12/2026
**Scrum Master:** Josemar Nzola · **Product Owner:** Mauro Martins · **Developers:** Mauro Martins, Josemar Nzola, Rossana Bastos

> **Nota de transparência:** nesta primeira sprint o grupo ainda não registou os eventos no próprio dia, por PR, como pede a act. 12 (p. 17). Este ficheiro foi escrito a 23/12/2026, no fim da sprint, com base no que aconteceu de facto e no histórico do GitHub. Esta falha é tratada na retrospectiva (secção 4) e, a partir da Sprint 2, cada evento é registado no próprio dia.

---

## 1. Planeamento da Sprint (Dia 1 — 20/12/2026)

**Participantes:** Mauro, Josemar, Rossana
**Duração:** não registada

### 1.1 Objectivo da Sprint (porquê)
> Ter o projecto montado, com repositório, quadro e lista do produto, e uma primeira versão da aplicação, a funcionar localmente e publicada na Vercel com a base de dados alojada, em que o utilizador entra com palavra-passe e vê apenas o menu do seu perfil (HU01) e o administrador cria utilizadores e atribui-lhes um perfil (HU02).

### 1.2 Issues escolhidas (o quê)

| Issue | Título | Responsável | Revisor | Porque entra nesta sprint |
|---|---|---|---|---|
| — | Arranque: `processo.md` (Parte I), repositório, quadro Kanban, README | Mauro e Josemar | — | Exigido antes de começar a programar (p. 12 e 16) |
| — | Act. 10: documento de requisitos, issues e diagrama de casos de uso | Mauro | Josemar | Sem a lista do produto não há issues para planear |
| #__ | TEC01 — Configurar projecto, base de dados e publicação | Josemar | Mauro | Base técnica para programar e publicar |
| #1 | HU01 — Autenticação por palavra-passe | Rossana | Josemar | 1.º item da lista do produto |
| #2 | HU02 — Gerir utilizadores e perfis | Mauro | Rossana | 2.º item da lista do produto |

### 1.3 Plano (como)

| Item | Tarefas |
|---|---|
| Arranque | Rever as secções do `processo.md`; criar o quadro com colunas, WIP, campo de iteração e vistas; README com membros e links |
| Act. 10 | Etiquetas, 15 issues, `requisitos.md`, diagrama de casos de uso |
| TEC01 | Projecto Next.js; PostgreSQL no Neon com Prisma; tabelas `Utilizador` e `Perfil`; dados fictícios; publicação na Vercel |
| HU01 | Página de entrada acessível e responsiva; bcrypt; sessão; protecção por perfil no servidor; «Sair» |
| HU02 | Lista, criação, edição e desactivação de utilizadores (só Administrador) |

### 1.4 Acções no quadro
- [x] Quadro criado com as colunas do fluxo, WIP = 3, campo Sprint e vistas
- [ ] Campo **Sprint** = «Sprint 1» nas issues escolhidas
- [ ] Responsável (*Assignee*) atribuído a cada issue

---

## 2. Reuniões diárias (escritas)

> Regra (`processo.md`, secção 3): cada membro escreve 3 linhas até às 22h00 de cada dia; o SM junta-as num PR no mesmo dia. **Nesta sprint não foram registadas no próprio dia.** Cada membro preenche abaixo apenas o que fez de facto em cada dia; se não trabalhou no projecto nesse dia, escreve «Sem trabalho no projecto».

### Dia 1 — 20/12/2026 · Semana simulada 1
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Li o enunciado; com apoio de IA, preparei o rascunho do `processo.md` (Parte I) e a proposta de tecnologia (Next.js, PostgreSQL, Vercel) | Organizar o repositório e o quadro | Papéis do grupo ainda por decidir |
| Josemar | Nenhuma actividade registada | — | — |
| Rossana | Nenhuma actividade registada | — | — |

### Dia 2 — 21/12/2026 · Semana simulada 1
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Nenhuma actividade registada | — | — |
| Josemar | Nenhuma actividade registada | — | — |
| Rossana | Nenhuma actividade registada | — | — |

### Dia 3 — 22/12/2026 · Semana simulada 2
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Nenhuma actividade registada | — | — |
| Josemar | Nenhuma actividade registada | — | — |
| Rossana | Nenhuma actividade registada | — | — |

### Dia 4 — 23/12/2026 · Semana simulada 2
| Membro | O que fiz | O que vou fazer | Impedimentos |
|---|---|---|---|
| Mauro | Revi as secções 1 e 4 do `processo.md`; criei as etiquetas e as issues da lista do produto; submeti o `requisitos.md` e o diagrama de casos de uso; preenchi a secção 8 (verificação da IA com o Gemini) | Planeamento da Sprint 2 e início da HU02 | Rossana indisponível; fiz a parte dela dos requisitos |
| Josemar | Criei o quadro Kanban (colunas, WIP = 3, campo Sprint, vistas, acesso público) e o README | Começar a TEC01 | Rossana indisponível, fiz a parte dela das sessões |
| Rossana | Nenhuma actividade registada | — | — |

---

## 3. Revisão da Sprint (Dia 4 — 23/12/2026)

**Participantes:** Não registado
**Duração:** Não registada

| Item | Estado no fim da sprint | Cumpre a Definição de Pronto? |
|---|---|---|
| Arranque (`processo.md`, quadro, README) | Concluído; secções 2, 3, 6 e 7 do `processo.md` ainda em revisão | Parcialmente |
| Act. 10 (requisitos, issues, diagrama) | Concluído | Sim, depois do merge do PR |
| TEC01 | Não iniciada | Não → volta à lista do produto |
| HU01 | Não iniciada | Não → volta à lista do produto |
| HU02 | Não iniciada | Não → volta à lista do produto |

**O que foi demonstrado:** o quadro Kanban, o `processo.md`, a lista do produto com as 15 histórias e o diagrama de casos de uso. Ainda não há aplicação para demonstrar.

**Demonstração enviada ao coordenador:** Nenhuma actividade registada

**Retorno recebido:** Nenhuma actividade registada

**Alterações à lista do produto decididas na revisão:** TEC01, HU01 e HU02 passam para a Sprint 2, mantendo a ordem.

**Versão publicada:** ainda não existe.

---

## 4. Retrospectiva da Sprint (Dia 4 — 23/12/2026)

**Participantes:** Não registado
**Duração:** Não registada

> Proposta com base nos factos da sprint; o grupo confirma, altera ou acrescenta na reunião.

**O que correu bem:**
- O quadro Kanban, o `processo.md` e a lista do produto ficaram prontos, o que permite planear a Sprint 2 com issues concretas.
- A verificação da resposta da IA (act. 8) mostrou na prática porque é preciso confirmar tudo no Scrum Guide.

**O que correu mal:**
- Os eventos (planeamento e reuniões diárias) não foram registados no próprio dia, por PR.
- Os primeiros ficheiros foram gravados directamente na `main`, sem ramo nem revisão.
- Não houve código: a TEC01, a HU01 e a HU02 não começaram.
- A Rossana esteve indisponível e o trabalho dela foi feito por outro membro.

**Melhorias para a Sprint 2:**
1. O planeamento e cada reunião diária entram por PR no próprio dia, até às 22h00; o Scrum Master confirma todas as noites.
2. Nenhuma alteração vai directamente para a `main`: tudo passa por ramo, PR e revisão de outro membro.

**Revisão do «Desafio a vigiar»** (falta de experiência com o Kanban — `processo.md`, secção 6): confirmou-se. O quadro foi criado, mas ainda não foi usado para gerir o fluxo (nenhuma issue passou por «Em curso»). Na Sprint 2, o Scrum Master revê o quadro em cada reunião diária.

---

## 5. Contribuições e revisões de cada membro (p. 10)

| Membro | Contribuição (link do PR) | Revisão feita a um colega (link do PR) |
|---|---|---|
| Mauro | *(link do PR `docs/requisitos` e do PR da secção 8)* | *(link do PR que reviste)* |
| Josemar | *(link)* | *(link do PR `docs/requisitos`, se o reviu)* |
| Rossana | Sem contribuição nesta sprint (indisponível) | Sem revisão nesta sprint |

---

## 6. Medidas de fluxo (act. 13)

| Medida | Valor | Como foi calculada |
|---|---|---|
| Trabalho em curso (máximo atingido) | 0 | Nenhuma issue esteve na coluna «Em curso» |
| Débito | 0 | Nenhuma issue da lista do produto chegou a «Concluído» |
| Idade do item mais antigo ainda em curso | — | Não houve itens em curso |
| Tempo de ciclo (3 issues) | — | Não há issues concluídas |

**Interpretação e o que muda na Sprint 2:** os números a zero mostram que a Sprint 1 foi usada para preparar o processo e a lista do produto, e não para desenvolver. As tarefas de arranque não estavam no quadro como issues, por isso não aparecem nas medidas. Na Sprint 2, todo o trabalho, incluindo a documentação, passa a ter uma issue no quadro, para as medidas reflectirem o que a equipa faz.

---

## 7. Etiqueta da sprint

- [ ] `git tag sprint-1` no último commit da `main` e `git push --tags` (ou: GitHub → **Releases** → **Create a new release** → tag `sprint-1`)
- [ ] Versão publicada na Vercel actualizada (não aplicável: ainda não há aplicação)
