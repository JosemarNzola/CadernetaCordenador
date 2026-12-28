import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import FormularioUtilizador from "@/components/FormularioUtilizador";
import { criarUtilizador } from "../acoes";

export const dynamic = "force-dynamic";

export default async function NovoUtilizador() {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const perfis = await prisma.perfil.findMany({ orderBy: { id: "asc" } });

  return (
    <section className="cartao cartao-estreito">
      <p>
        <Link href="/administrador/utilizadores">← Utilizadores</Link>
      </p>
      <h1>Novo utilizador</h1>
      <FormularioUtilizador accao={criarUtilizador} perfis={perfis} />
    </section>
  );
}
