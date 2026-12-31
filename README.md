# Caderneta Digital do Coordenador de Turno

Aplicação web responsiva para apoiar os coordenadores de turno na gestão de
turmas, alunos, ocorrências, medidas e histórico dos alunos.

**Disciplina:** Engenharia de Software I — Lab #02 (ISPTEC, 2026/2027)
**Turma:** EINF5_M3 · **Grupo:** G1

## Membros
| Nome           | Número   | Responsabilidade no Scrum |
|----------------|----------|---------------------------|
| Mauro Martins  | 20240327 | Product Owner + Developer |
| Josemar Nzola  | 20240326 | Scrum Master + Developer  |
| Rossana Bastos | 20242836 | Developer                 |

## Links
- Quadro Kanban: https://github.com/users/JosemarNzola/projects/1
- Aplicação publicada: https://caderneta-cordenador.vercel.app/
- Acordo de trabalho: [processo.md](processo.md)
- Requisitos: [requisitos.md](requisitos.md)
- Registo das sprints: [sprints/](sprints/)

## 1. Documentação técnica
**Tecnologias:** Next.js, PostgreSQL (Neon), Prisma, publicação na Vercel.

**Requisitos:** Node.js 20 ou superior e Git.

**Executar localmente**
1. Clonar o repositório:
   ```
   git clone https://github.com/JosemarNzola/CadernetaCordenador.git
   cd CadernetaCordenador
   ```
2. Instalar as dependências: `npm install`
3. Copiar o ficheiro `.env.example` para `.env` e preencher:
   - `DATABASE_URL` — a connection string da base de dados no Neon;
   - `SESSION_SECRET` — uma frase longa e aleatória.
4. Criar as tabelas e os dados fictícios (só numa base de dados nova):
   ```
   npm run db:push
   npm run db:seed
   ```
5. Arrancar: `npm run dev` e abrir http://localhost:3000

**Utilizadores de teste (dados fictícios):** `admin`, `coordenador` e `direccao`, todos com a palavra-passe `Teste123!`.

**Verificar a ligação à base de dados:** abrir `/estado`.

## 2. Manual do utilizador

**Entrar e sair**
1. Abrir https://caderneta-cordenador.vercel.app/
2. Escrever o nome de utilizador e a palavra-passe e carregar em «Entrar».
3. A aplicação abre a área do seu perfil (Administrador, Coordenador de Turno ou Direcção), só com as opções desse perfil.
4. Para terminar, carregar em «Sair», no canto superior direito. A sessão também termina sozinha ao fim de 30 minutos.

**Gerir utilizadores (perfil Administrador)**
1. Na Área do Administrador, carregar em «Utilizadores e perfis».
2. **Criar:** «Novo utilizador» → preencher o nome completo, o nome de utilizador, a palavra-passe inicial (mínimo 8 caracteres) e o perfil → «Criar utilizador».
3. **Editar:** «Editar» na linha do utilizador → alterar o nome, o perfil ou a palavra-passe → «Guardar alterações».
4. **Desactivar:** «Desactivar» na linha do utilizador. Um utilizador desactivado deixa de conseguir entrar; pode voltar a ser activado com «Activar».

**Turnos, cursos, classes e turmas (perfil Administrador)**
1. Na Área do Administrador, carregar em «Turnos, cursos e classes».
2. Escolher o separador (Turnos, Cursos ou Classes), escrever o nome na caixa e carregar em «Acrescentar». Para mudar um nome, alterá-lo na lista e carregar em «Guardar». Só é possível apagar um elemento que não esteja a ser usado por nenhuma turma.
3. No separador «Turmas», carregar em «Nova turma» → preencher o nome (ex.: INF10A), o ano lectivo (ex.: 2026/2027), o turno, o curso e a classe → «Criar turma». Não é possível repetir a mesma turma no mesmo ano lectivo, nem apagar uma turma que tenha alunos.

**Alunos (perfil Coordenador de Turno)**
1. Na Área do Coordenador, carregar em «Alunos».
2. **Registar:** «Registar aluno» → preencher o número de processo, o nome, a data de nascimento, o sexo e a turma → «Registar aluno». O número de processo não pode repetir-se.
3. **Pesquisar:** escrever o nome ou o número de processo na caixa «Pesquisar» e, se quiser, escolher a turma → «Procurar».
4. **Editar:** «Editar» na linha do aluno → alterar os dados → «Guardar alterações».

*(As restantes funções são acrescentadas a este manual à medida que ficam prontas.)*

## 3. Relatório de testes

### Testes da HU01 — Autenticação por palavra-passe
**Versão testada:** https://caderneta-cordenador.vercel.app/ (etiqueta `sprint-2`)
**Data dos testes:** 28/12/2026 · **Testado por:** Rossana Bastos
**Utilizadores de teste (fictícios):** `admin`, `coordenador`, `direccao` — palavra-passe `Teste123!`

| # | Teste | Resultado esperado | Resultado |
|---|---|---|---|
| T1 | Abrir a página inicial sem sessão | Aparece o ecrã «Entrar» | Passou |
| T2 | Entrar com `admin` e palavra-passe errada | Mensagem «Nome de utilizador ou palavra-passe incorrectos.» | Passou |
| T3 | Entrar com `admin` / `Teste123!` | Abre a «Área do Administrador» | Passou |
| T4 | Com o admin, abrir `/coordenador` | Aparece «Não tem permissão» | Passou |
| T5 | Carregar em «Sair» e abrir `/administrador` | Volta ao ecrã «Entrar» | Passou |
| T6 | Entrar com `coordenador` e com `direccao` | Cada um vê só a sua área | Passou |
| T7 | Abrir `/estado` | «Base de dados ligada. Existem 3 perfis e 3 utilizadores de teste.» | Passou |
| A1 | Usar o ecrã «Entrar» só com o teclado | Consegue-se entrar sem rato | Passou |
| A2 | Abrir o ecrã «Entrar» no telemóvel | Tudo cabe no ecrã | Passou |
| A3 | Ver as etiquetas dos campos | Cada campo tem o nome visível | Passou |

**Observação:** no telemóvel não é possível ver a palavra-passe depois de a escrever. Foi registada como melhoria na lista do produto (HU16).

### Testes da HU02 — Gerir utilizadores e perfis
**Versão testada:** versão de teste (Preview) do PR #34 · **Data dos testes:** 28/12/2026 · **Testado por:** Josemar Nzola

| # | Teste | Resultado esperado | Resultado |
|---|---|---|---|
| T8 | Entrar como `admin` e abrir «Utilizadores e perfis» | Aparece a lista de utilizadores | Passou |
| T9 | Criar um utilizador novo com o perfil Coordenador | Mensagem «Utilizador criado» e o utilizador aparece na lista | Passou |
| T10 | Criar outro utilizador com o mesmo nome de utilizador | Mensagem de erro «Já existe um utilizador com o nome…» | Passou |
| T11 | Editar o nome do utilizador criado | Mensagem «Alterações guardadas» e o nome actualizado | Passou |
| T12 | Desactivar o utilizador e tentar entrar com ele | Não consegue entrar | Passou |
| T13 | Entrar como `coordenador` e abrir `/administrador/utilizadores` | Aparece «Não tem permissão» | Passou |

### Testes da HU03 — Gerir turnos, cursos, classes e turmas
**Versão testada:** versão de teste (Preview) do PR da HU03 · **Data dos testes:** 30/12/2026 · **Testado por:** Mauro Martins

| # | Teste | Resultado esperado | Resultado |
|---|---|---|---|
| T14 | Abrir «Turnos, cursos e classes» | Aparecem os turnos Manhã e Tarde | Passou |
| T15 | Acrescentar o turno «Noite» | Mensagem «Turno «Noite» acrescentado.» | Passou |
| T16 | Acrescentar outra vez o turno «Manhã» | Erro «Já existe o turno «Manhã».» | Passou |
| T17 | Mudar o nome do curso «Mecânica» para «Mecânica Industrial» | Mensagem «Alteração guardada.» | Passou |
| T18 | Criar a turma INF10A (2026/2027, Manhã, Informática, 10.ª) | Mensagem «Turma criada.» e a turma na lista | Passou |
| T19 | Criar outra vez a turma INF10A em 2026/2027 | Erro «Já existe a turma INF10A em 2026/2027.» | Passou |
| T20 | Editar a turma INF10A e mudar o turno para Tarde | Mensagem «Alterações guardadas.» | Passou |
| T21 | Apagar o turno Tarde, usado pela INF10A | Erro «Não é possível apagar…» | Passou |
| T22 | Entrar como `coordenador` e abrir `/administrador/turmas` | Aparece «Não tem permissão» | Passou |

### Testes da HU04 — Registar e pesquisar alunos
**Versão testada:** versão de teste (Preview) do PR da HU04 · **Data dos testes:** 31/12/2026 · **Testado por:** Josemar Nzola

| # | Teste | Resultado esperado | Resultado |
|---|---|---|---|
| T23 | Entrar como `coordenador` e abrir «Alunos» | «Ainda não há alunos registados.» | Passou |
| T24 | Registar o aluno 1001 (fictício) na turma INF10A | Mensagem «Aluno registado.» e o aluno na lista | Passou |
| T25 | Registar outro aluno com o número 1001 | Erro «Já existe um aluno com o número de processo 1001.» | Passou |
| T26 | Pesquisar «Teste» | Aparece o aluno registado | Passou |
| T27 | Editar o nome do aluno | Mensagem «Alterações guardadas.» | Passou |
| T28 | Entrar como `admin` e abrir `/coordenador/alunos` | Aparece «Não tem permissão» | Passou |
