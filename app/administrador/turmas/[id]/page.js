import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import FormularioTurma from "@/components/FormularioTurma";
import { actualizarTurma } from "../acoes";
import { listasDaEstrutura } from "../dados";

export const dynamic = "force-dynamic";

export default async function EditarTurma({ params }) {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const { id } = await params;
  const turma = await prisma.turma.findUnique({ where: { id: Number(id) } });
  if (!turma) notFound();
  const listas = await listasDaEstrutura();

  return (
    <section className="cartao cartao-estreito">
      <p>
        <Link href="/administrador/turmas">← Turmas</Link>
      </p>
      <h1>Editar turma {turma.nome}</h1>
      <FormularioTurma accao={actualizarTurma} {...listas} turma={turma} />
    </section>
  );
}
