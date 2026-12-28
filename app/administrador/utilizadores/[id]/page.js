import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import FormularioUtilizador from "@/components/FormularioUtilizador";
import { actualizarUtilizador } from "../acoes";

export const dynamic = "force-dynamic";

export default async function EditarUtilizador({ params }) {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const { id } = await params;
  const [utilizador, perfis] = await Promise.all([
    prisma.utilizador.findUnique({ where: { id: Number(id) } }),
    prisma.perfil.findMany({ orderBy: { id: "asc" } }),
  ]);
  if (!utilizador) notFound();

  return (
    <section className="cartao cartao-estreito">
      <p>
        <Link href="/administrador/utilizadores">← Utilizadores</Link>
      </p>
      <h1>Editar utilizador</h1>
      <FormularioUtilizador
        accao={actualizarUtilizador}
        perfis={perfis}
        utilizador={{
          id: utilizador.id,
          nome: utilizador.nome,
          nomeUtilizador: utilizador.nomeUtilizador,
          perfilId: utilizador.perfilId,
        }}
      />
    </section>
  );
}
