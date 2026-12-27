import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function estadoDaBaseDeDados() {
  try {
    const [perfis, utilizadores] = await Promise.all([
      prisma.perfil.count(),
      prisma.utilizador.count(),
    ]);
    return { ligada: true, perfis, utilizadores };
  } catch (erro) {
    console.error(erro);
    return { ligada: false };
  }
}

export default async function PaginaEstado() {
  const estado = await estadoDaBaseDeDados();

  return (
    <section className="cartao">
      <h1>Estado do sistema</h1>
      {estado.ligada ? (
        <p className="ok" role="status">
          Base de dados ligada. Existem {estado.perfis} perfis e {estado.utilizadores} utilizadores de teste.
        </p>
      ) : (
        <p className="erro" role="alert">
          Não foi possível ligar à base de dados. Confirme a variável DATABASE_URL no ficheiro
          .env (localmente) ou nas definições do projecto na Vercel.
        </p>
      )}
    </section>
  );
}