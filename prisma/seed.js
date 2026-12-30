// Dados FICTÍCIOS para testes e demonstração (Lei n.º 22/11; enunciado, p. 7)
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

// Palavra-passe de teste igual para os três utilizadores de demonstração.
// Não usar em produção real.
const PALAVRA_PASSE_TESTE = "Teste123!";

async function main() {
  const perfis = ["Administrador", "Coordenador", "Direcção"];
  for (const nome of perfis) {
    await prisma.perfil.upsert({ where: { nome }, update: {}, create: { nome } });
  }

  const hash = await bcrypt.hash(PALAVRA_PASSE_TESTE, 10);
  const utilizadores = [
    { nome: "Ana Admin (fictícia)", nomeUtilizador: "admin", perfil: "Administrador" },
    { nome: "Carlos Coordenador (fictício)", nomeUtilizador: "coordenador", perfil: "Coordenador" },
    { nome: "Diana Directora (fictícia)", nomeUtilizador: "direccao", perfil: "Direcção" },
  ];

  for (const u of utilizadores) {
    const perfil = await prisma.perfil.findUnique({ where: { nome: u.perfil } });
    await prisma.utilizador.upsert({
      where: { nomeUtilizador: u.nomeUtilizador },
      update: {},
      create: { nome: u.nome, nomeUtilizador: u.nomeUtilizador, palavraPasse: hash, perfilId: perfil.id },
    });
  }

  console.log("Dados fictícios criados: 3 perfis e 3 utilizadores.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
