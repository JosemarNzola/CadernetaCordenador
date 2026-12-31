import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import FormularioAluno from "@/components/FormularioAluno";
import { actualizarAluno } from "../acoes";

export const dynamic = "force-dynamic";

export default async function EditarAluno({ params }) {
  const acesso = await verificarAcesso("Coordenador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const { id } = await params;
  const [aluno, turmas] = await Promise.all([
    prisma.aluno.findUnique({ where: { id: Number(id) } }),
    prisma.turma.findMany({ orderBy: [{ anoLectivo: "desc" }, { nome: "asc" }] }),
  ]);
  if (!aluno) notFound();

  return (
    <section className="cartao cartao-estreito">
      <p>
        <Link href="/coordenador/alunos">← Alunos</Link>
      </p>
      <h1>Editar aluno</h1>
      <FormularioAluno
        accao={actualizarAluno}
        turmas={turmas}
        aluno={{
          id: aluno.id,
          numeroProcesso: aluno.numeroProcesso,
          nome: aluno.nome,
          dataNascimento: aluno.dataNascimento.toISOString().slice(0, 10),
          sexo: aluno.sexo,
          turmaId: aluno.turmaId,
        }}
      />
    </section>
  );
}
