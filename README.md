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
