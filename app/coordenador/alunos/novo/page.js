import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import FormularioAluno from "@/components/FormularioAluno";
import { criarAluno } from "../acoes";

export const dynamic = "force-dynamic";

export default async function NovoAluno() {
  const acesso = await verificarAcesso("Coordenador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const turmas = await prisma.turma.findMany({ orderBy: [{ anoLectivo: "desc" }, { nome: "asc" }] });

  return (
    <section className="cartao cartao-estreito">
      <p>
        <Link href="/coordenador/alunos">← Alunos</Link>
      </p>
      <h1>Registar aluno</h1>
      {turmas.length === 0 ? (
        <p className="erro" role="alert">Ainda não há turmas. Peça ao administrador para criar as turmas primeiro.</p>
      ) : (
        <FormularioAluno accao={criarAluno} turmas={turmas} />
      )}
    </section>
  );
}
