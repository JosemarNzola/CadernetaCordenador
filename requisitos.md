# Documento de requisitos — Caderneta Digital do Coordenador de Turno

**Actividade 10 (Objectivos 6 e 9)** · Engenharia de Software I — Lab #02 · ISPTEC
**Grupo:** Mauro Martins (PO) · Josemar Nzola (SM) · Rossana Bastos
**Fontes:** enunciado do Lab #02 (pedidos do coordenador, p. 4–5; cenários e produto mínimo, p. 5; interface e segurança, p. 6; dados pessoais, p. 7); SOMMERVILLE, *Software Engineering*, 10.ª ed., cap. 3, 4 e 5; NIELSEN, 10 heurísticas; W3C, WCAG 2.2.

> Os pedidos do coordenador são o ponto de partida e não a especificação final (p. 5). Neste documento analisamo-los, identificamos actores e perfis, acrescentamos requisitos não funcionais, propomos uma função nova e rejeitamos dois pedidos, com justificação.

---

## 1. Actores e perfis de utilizador

### 1.1 Actores que usam o sistema (perfis de acesso)

| Perfil | Quem é | O que pode fazer | De onde vem |
|---|---|---|---|
| **Administrador** | Funcionário da secretaria ou dos serviços de informática | Gerir utilizadores e perfis; gerir turnos, cursos, classes e turmas | Pedidos «Gerir utilizadores e permissões» e «Gerir turnos, cursos, classes e turmas» (p. 4) |
| **Coordenador de turno** | Utilizador principal | Gerir alunos e encarregados; registar ocorrências, testemunhas e medidas; acompanhar medidas; registar contactos; consultar histórico; gerar relatórios | Contextualização e todos os cenários (p. 4–5) |
| **Direcção** | Director ou subdirector pedagógico | Apenas consultar relatórios e indicadores (só leitura) | Cenário 3: «a direcção pede ao coordenador um resumo das ocorrências por turma» (p. 5) |

Os três perfis são especializações de **Utilizador**, que só tem acesso depois de se autenticar com palavra-passe (produto mínimo, módulo 1, p. 5; segurança mínima, p. 6).

### 1.2 Pessoas que aparecem nos dados, mas não usam o sistema

| Pessoa | Porque não é utilizador |
|---|---|
| **Aluno** | É o objecto do registo; não acede à caderneta. |
| **Encarregado de educação** | É contactado pelo coordenador (pedido «Registar contactos com encarregados», p. 4), mas não entra no sistema. |
| **Professor / funcionário** | No cenário 1 são **testemunhas** (p. 5): ficam registados como intervenientes da ocorrência, mas não precisam de conta. |

Decisão: dar conta a professores ou encarregados aumentaria a exposição de dados pessoais de menores sem ser pedido pelo coordenador (Lei n.º 22/11, p. 7). Fica como ideia para versões futuras.

---

## 2. Requisitos funcionais

Legenda: **PM** = produto mínimo obrigatório (p. 5). Cada RF corresponde a um pedido do coordenador (p. 4–5), excepto o RF15, que é proposto pelo grupo.

| ID | Requisito funcional | Pedido de origem (p. 4–5) | PM |
|---|---|---|---|
| RF01 | O sistema deve permitir entrar e sair com nome de utilizador e palavra-passe e mostrar apenas as funções do perfil do utilizador. | Gerir utilizadores e permissões | **Sim** (módulo 1) |
| RF02 | O administrador deve poder criar, editar, desactivar utilizadores e atribuir-lhes um perfil. | Gerir utilizadores e permissões | **Sim** (módulo 1) |
| RF03 | O administrador deve poder gerir turnos, cursos, classes e turmas. | Gerir turnos, cursos, classes e turmas | **Sim** (módulo 2) |
| RF04 | O coordenador deve poder registar, editar, pesquisar e consultar alunos, associados a uma turma. | Registar e consultar alunos | **Sim** (módulo 2) |
| RF05 | O coordenador deve poder registar uma ocorrência com data, hora, local, tipo, gravidade e descrição detalhada. | Registar ocorrências; Descrever detalhadamente os acontecimentos | **Sim** (módulo 3) |
| RF06 | O sistema deve permitir associar vários alunos, de turmas diferentes, à mesma ocorrência. | Associar vários alunos a uma ocorrência | **Sim** (módulo 3) |
| RF07 | O coordenador deve poder registar a medida ou decisão aplicada a cada aluno de uma ocorrência. | Registar medidas e decisões | **Sim** (módulo 4) |
| RF08 | O sistema deve mostrar o histórico individual do aluno: ocorrências e medidas, por ordem cronológica. | Consultar o histórico individual dos alunos | **Sim** (módulo 5) |
| RF09 | O coordenador deve poder registar testemunhas e intervenientes (professores, funcionários, outros alunos) numa ocorrência. | Registar testemunhas e intervenientes | Não |
| RF10 | O coordenador deve poder marcar o estado de cada medida (pendente, cumprida, não cumprida) e ver as medidas com prazo ultrapassado. | Acompanhar o cumprimento das medidas | Não |
| RF11 | O coordenador deve poder registar encarregados de educação e associá-los a um ou mais alunos. | Registar e associar encarregados de educação | Não |
| RF12 | O coordenador deve poder registar contactos com encarregados (data, meio, motivo, resultado), ligados a uma ocorrência ou a um aluno. | Registar contactos com encarregados | Não |
| RF13 | O sistema deve gerar relatórios e indicadores: número de ocorrências por turma, por tipo e por período, e medidas por estado. | Gerar relatórios e indicadores | Não |
| RF14 | A direcção deve poder consultar os relatórios e indicadores, sem poder alterar dados. | Gerar relatórios e indicadores (cenário 3) | Não |
| RF15 | **(Proposto pelo grupo)** O sistema deve registar quem criou ou alterou cada ocorrência e medida, e quando. | — | Não |

### 2.1 Pedidos rejeitados

| Pedido (p. 4–5) | Decisão | Justificação |
|---|---|---|
| Agendar reuniões | **Rejeitado nesta versão** | Não aparece em nenhum dos três cenários nem no produto mínimo. Exige gestão de calendário e de participantes externos. O registo de contactos (RF12) já permite anotar que foi combinada uma reunião. |
| Enviar notificações e lembretes | **Rejeitado nesta versão** | Exige um serviço externo de SMS ou e-mail, com custos e dados pessoais de encarregados a sair do sistema (Lei n.º 22/11). Os prazos ultrapassados das medidas (RF10) já aparecem no ecrã do coordenador, o que cobre o essencial do cenário 2. |

Podem voltar à lista do produto se o coordenador insistir no retorno de uma revisão de sprint.

### 2.2 Função proposta

**RF15 — Registo de alterações (auditoria).** As ocorrências disciplinares podem ter consequências para os alunos. Saber quem registou ou alterou cada informação dá confiança ao coordenador e à direcção e apoia o requisito de segurança RNF09.

---

## 3. Requisitos não funcionais

| ID | Categoria | Requisito não funcional | Fonte |
|---|---|---|---|
| RNF01 | Usabilidade | A interface deve seguir as 10 heurísticas de Nielsen; em particular, mostrar sempre o resultado de cada acção (ex.: «Ocorrência guardada») e pedir confirmação antes de apagar. | p. 6; Nielsen |
| RNF02 | Usabilidade | Um coordenador deve conseguir registar uma ocorrência com 3 alunos e 2 testemunhas em menos de 5 minutos, sem ajuda. | Cenário 1 (p. 5) |
| RNF03 | Acessibilidade | O texto deve ter contraste mínimo de 4,5:1 com o fundo. | p. 6; WCAG 2.2, critério 1.4.3 |
| RNF04 | Acessibilidade | As imagens que transmitem informação devem ter texto alternativo. | p. 6; WCAG 2.2, critério 1.1.1 |
| RNF05 | Acessibilidade | Todas as funções devem poder ser usadas só com o teclado, com o foco sempre visível. | p. 6; WCAG 2.2, critérios 2.1.1 e 2.4.7 |
| RNF06 | Acessibilidade | Todos os campos de formulário devem ter etiquetas visíveis e as mensagens de erro devem explicar como corrigir o problema. | p. 6; WCAG 2.2, critérios 3.3.1, 3.3.2 e 3.3.3 |
| RNF07 | Portabilidade | A aplicação deve ser web e responsiva: utilizável num ecrã de computador e num telemóvel com 320 px de largura, sem deslocamento horizontal. | p. 6; WCAG 2.2, critério 1.4.10 |
| RNF08 | Segurança | As palavras-passe devem ser guardadas cifradas com uma função de *hash* própria para isso (ex.: bcrypt), nunca em texto simples. | p. 6 (segurança mínima) |
| RNF09 | Segurança | O controlo de acesso por perfil deve ser verificado no servidor, e não apenas escondendo botões na interface. | p. 6: «cada perfil só veja e faça o que lhe é permitido» |
| RNF10 | Segurança | A sessão deve terminar após 30 minutos sem actividade. | Boa prática; dados de menores |
| RNF11 | Privacidade | Todos os dados usados em testes, demonstração e versão publicada devem ser fictícios. | p. 7; Lei n.º 22/11 |
| RNF12 | Persistência | Na versão publicada, os dados devem persistir entre novas publicações, guardados numa base de dados PostgreSQL alojada (não no sistema de ficheiros da Vercel). | p. 6; p. 21 (5 % da publicação) |
| RNF13 | Instalação | A aplicação deve executar localmente a partir do código do repositório, seguindo as instruções do README. | p. 6; p. 20 |
| RNF14 | Desempenho | As páginas de consulta (lista de alunos, histórico) devem abrir em menos de 3 segundos com até 1000 alunos e 5000 ocorrências. | Boa prática |
| RNF15 | Idioma | Toda a interface deve estar em português. | Contexto do cliente (p. 4) |

---

## 4. Histórias de utilizador

Formato pedido no enunciado (p. 16): «Como <tipo de utilizador>, quero <acção>, para <benefício>». Cada história é uma issue no GitHub; o texto completo de cada issue, com os critérios de aceitação, está no ficheiro `issues.md`.

| Issue | História | RF | Etiquetas |
|---|---|---|---|
| HU01 | Como **utilizador**, quero entrar com o meu nome de utilizador e palavra-passe, para aceder só às funções do meu perfil. | RF01 | `produto-mínimo` |
| HU02 | Como **administrador**, quero criar utilizadores e atribuir-lhes um perfil, para controlar quem acede à caderneta. | RF02 | `produto-mínimo` |
| HU03 | Como **administrador**, quero registar turnos, cursos, classes e turmas, para organizar os alunos pela estrutura da escola. | RF03 | `produto-mínimo` |
| HU04 | Como **coordenador de turno**, quero registar e pesquisar alunos de uma turma, para encontrar rapidamente quem está envolvido num acontecimento. | RF04 | `produto-mínimo` |
| HU05 | Como **coordenador de turno**, quero registar uma ocorrência com a descrição detalhada do que aconteceu, para não depender de cadernos e papéis soltos. | RF05 | `produto-mínimo` |
| HU06 | Como **coordenador de turno**, quero associar vários alunos, de turmas diferentes, à mesma ocorrência, para registar o acontecimento uma só vez. | RF06 | `produto-mínimo` |
| HU07 | Como **coordenador de turno**, quero registar a medida aplicada a cada aluno de uma ocorrência, para que as decisões fiquem documentadas. | RF07 | `produto-mínimo` |
| HU08 | Como **coordenador de turno**, quero consultar o histórico de um aluno, para conhecer as ocorrências e medidas anteriores antes de decidir. | RF08 | `produto-mínimo` |
| HU09 | Como **coordenador de turno**, quero registar as testemunhas e os intervenientes de uma ocorrência, para saber quem viu o que aconteceu. | RF09 | — |
| HU10 | Como **coordenador de turno**, quero marcar se cada medida foi cumprida e ver as que estão atrasadas, para acompanhar o seu cumprimento. | RF10 | — |
| HU11 | Como **coordenador de turno**, quero registar os encarregados de educação e associá-los aos alunos, para saber a quem ligar. | RF11 | — |
| HU12 | Como **coordenador de turno**, quero registar cada contacto feito com um encarregado, para saber se ele já foi informado. | RF12 | — |
| HU13 | Como **coordenador de turno**, quero gerar um resumo das ocorrências por turma e por período, para responder aos pedidos da direcção. | RF13 | — |
| HU14 | Como **membro da direcção**, quero consultar os relatórios e indicadores sem poder alterar dados, para acompanhar a disciplina na escola. | RF14 | — |
| HU15 | Como **coordenador de turno**, quero ver quem registou ou alterou uma ocorrência e quando, para confiar na informação. | RF15 | `proposta-do-grupo` |

Os requisitos não funcionais não são histórias: entram na **Definição de Pronto** do `processo.md` (pontos 5 a 9) e, por isso, aplicam-se a todas as issues.

---

## 5. Ordem da lista do produto e justificação

**Critério:** primeiro o produto mínimo, porque é obrigatório (p. 5); depois, o que responde aos cenários de utilização pela ordem em que acontecem (p. 5); por fim, o que não aparece em nenhum cenário.

| Posição | Issue | Justificação |
|---|---|---|
| 1 | HU01 Autenticação | Sem ela não há acesso por perfil; todas as outras dependem dela (módulo 1). |
| 2 | HU02 Utilizadores e perfis | Necessária para existirem coordenadores e administradores reais (módulo 1). |
| 3 | HU03 Turnos, cursos, classes e turmas | Um aluno pertence sempre a uma turma, por isso a turma vem primeiro (módulo 2). |
| 4 | HU04 Alunos | Uma ocorrência envolve alunos já registados (módulo 2). |
| 5 | HU05 Registar ocorrência | Núcleo do produto e do cenário 1 (módulo 3). |
| 6 | HU06 Vários alunos na ocorrência | Exigido explicitamente no módulo 3 e no cenário 1 (três alunos de turmas diferentes). |
| 7 | HU07 Registar medidas | Módulo 4; depende de existir a ocorrência. |
| 8 | HU08 Histórico do aluno | Módulo 5; só faz sentido quando já existem ocorrências e medidas. |
| 9 | HU09 Testemunhas e intervenientes | Completa o cenário 1 («quem testemunhou»). |
| 10 | HU10 Acompanhar medidas | Cenário 2: «saber se a medida aplicada foi cumprida». |
| 11 | HU11 Encarregados | Pré-requisito da HU12; o enunciado diz que os encarregados ficam para as sprints seguintes (p. 5). |
| 12 | HU12 Contactos com encarregados | Cenário 2: «se o encarregado de educação já foi contactado». |
| 13 | HU13 Relatórios e indicadores | Cenário 3: resumo das ocorrências por turma no fim do trimestre. |
| 14 | HU14 Consulta pela direcção | Depende da HU13; acrescenta só o perfil de leitura. |
| 15 | HU15 Auditoria (proposta) | Melhora a confiança e a segurança, mas não é pedida em nenhum cenário. |
| — | Agendar reuniões | Rejeitado (secção 2.1). |
| — | Notificações e lembretes | Rejeitado (secção 2.1). |

**Distribuição indicativa pelas sprints** (decidida no planeamento de cada sprint, com base no débito da anterior):

| Sprint | Issues previstas |
|---|---|
| Sprint 1 | Arranque (repositório, quadro, `processo.md`, requisitos) + HU01, HU02 |
| Sprint 2 | HU03, HU04, HU05 |
| Sprint 3 | HU06, HU07, HU08 → **produto mínimo completo** |
| Sprint 4 | HU09, HU10, HU11, HU12 |
| Sprint 5 | HU13, HU14 e, se houver tempo, HU15; testes finais e documentação |

---

## 6. Diagrama de casos de uso

![Diagrama de casos de uso](casos-de-uso.png)

**Leitura do diagrama**
- **Utilizador** é um actor geral; Coordenador de turno, Administrador e Direcção são especializações dele (seta de generalização) e por isso todos herdam o caso «Autenticar-se».
- «Registar ocorrência» **inclui** («include») «Associar vários alunos à ocorrência»: toda a ocorrência tem pelo menos um aluno.
- «Registar testemunhas e intervenientes» **estende** («extend») «Registar ocorrência»: só acontece quando houve testemunhas.
- Os casos a azul correspondem ao produto mínimo (p. 5).
- Os pedidos rejeitados (reuniões e notificações) não aparecem no diagrama.

O código-fonte em PlantUML está em `casos-de-uso.puml`, para poder ser editado.
