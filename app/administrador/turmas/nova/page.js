import Link from "next/link";
import { redirect } from "next/navigation";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import FormularioTurma from "@/components/FormularioTurma";
import { criarTurma } from "../acoes";
import { listasDaEstrutura } from "../dados";

export const dynamic = "force-dynamic";

export default async function NovaTurma() {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const listas = await listasDaEstrutura();
  const falta = ["turnos", "cursos", "classes"].filter((k) => listas[k].length === 0);

  return (
    <section className="cartao cartao-estreito">
      <p>
        <Link href="/administrador/turmas">← Turmas</Link>
      </p>
      <h1>Nova turma</h1>
      {falta.length > 0 ? (
        <p className="erro" role="alert">
          Antes de criar uma turma, registe pelo menos um elemento em: {falta.join(", ")}.{" "}
          <Link href={`/administrador/estrutura/${falta[0]}`}>Ir para {falta[0]}</Link>
        </p>
      ) : (
        <FormularioTurma accao={criarTurma} {...listas} />
      )}
    </section>
  );
}
