import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import { alternarActivo } from "./acoes";

export const dynamic = "force-dynamic";

const MENSAGENS = {
  criado: "Utilizador criado.",
  actualizado: "Alterações guardadas.",
  desactivado: "Utilizador desactivado. Já não consegue entrar.",
  activado: "Utilizador activado.",
  proprio: "Não pode desactivar a sua própria conta.",
};

export default async function PaginaUtilizadores({ searchParams }) {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const { mensagem } = await searchParams;
  const utilizadores = await prisma.utilizador.findMany({
    include: { perfil: true },
    orderBy: { nome: "asc" },
  });

  return (
    <section className="cartao">
      <p>
        <Link href="/administrador">← Área do Administrador</Link>
      </p>
      <h1>Utilizadores e perfis</h1>

      {MENSAGENS[mensagem] && (
        <p className={mensagem === "proprio" ? "erro" : "ok"} role="status">
          {MENSAGENS[mensagem]}
        </p>
      )}

      <p>
        <Link className="botao" href="/administrador/utilizadores/novo">
          Novo utilizador
        </Link>
      </p>

      <div className="tabela-rolavel">
        <table>
          <caption className="so-leitor">Lista de utilizadores</caption>
          <thead>
            <tr>
              <th scope="col">Nome</th>
              <th scope="col">Utilizador</th>
              <th scope="col">Perfil</th>
              <th scope="col">Estado</th>
              <th scope="col">Acções</th>
            </tr>
          </thead>
          <tbody>
            {utilizadores.map((u) => (
              <tr key={u.id}>
                <td>{u.nome}</td>
                <td>{u.nomeUtilizador}</td>
                <td>{u.perfil.nome}</td>
                <td>{u.activo ? "Activo" : "Desactivado"}</td>
                <td className="accoes-linha">
                  <Link href={`/administrador/utilizadores/${u.id}`}>Editar</Link>
                  {u.id !== acesso.utilizador.id && (
                    <form action={alternarActivo}>
                      <input type="hidden" name="id" value={u.id} />
                      <button type="submit" className="secundario">
                        {u.activo ? "Desactivar" : "Activar"}
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
