import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";

export const dynamic = "force-dynamic";

const MENSAGENS = { criado: "Aluno registado.", actualizado: "Alterações guardadas." };

export default async function PaginaAlunos({ searchParams }) {
  const acesso = await verificarAcesso("Coordenador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const { q = "", turma = "", mensagem } = await searchParams;
  const pesquisa = String(q).trim();
  const turmaId = Number(turma) || undefined;

  const [turmas, alunos] = await Promise.all([
    prisma.turma.findMany({ orderBy: [{ anoLectivo: "desc" }, { nome: "asc" }] }),
    prisma.aluno.findMany({
      where: {
        ...(turmaId ? { turmaId } : {}),
        ...(pesquisa
          ? {
              OR: [
                { nome: { contains: pesquisa, mode: "insensitive" } },
                { numeroProcesso: { contains: pesquisa } },
              ],
            }
          : {}),
      },
      include: { turma: true },
      orderBy: { nome: "asc" },
    }),
  ]);

  return (
    <section className="cartao">
      <p>
        <Link href="/coordenador">← Área do Coordenador</Link>
      </p>
      <h1>Alunos</h1>

      {MENSAGENS[mensagem] && <p className="ok" role="status">{MENSAGENS[mensagem]}</p>}

      <p>
        <Link className="botao" href="/coordenador/alunos/novo">Registar aluno</Link>
      </p>

      <form method="get" className="linha-formulario" role="search">
        <label htmlFor="q">Pesquisar</label>
        <input id="q" name="q" type="search" defaultValue={pesquisa} placeholder="Nome ou n.º de processo" />
        <label htmlFor="turma">Turma</label>
        <select id="turma" name="turma" defaultValue={turma}>
          <option value="">Todas</option>
          {turmas.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nome} ({t.anoLectivo})
            </option>
          ))}
        </select>
        <button type="submit">Procurar</button>
      </form>

      {alunos.length === 0 ? (
        <p>{pesquisa || turmaId ? "Nenhum aluno corresponde à pesquisa." : "Ainda não há alunos registados."}</p>
      ) : (
        <div className="tabela-rolavel">
          <table>
            <caption className="so-leitor">Lista de alunos</caption>
            <thead>
              <tr>
                <th scope="col">N.º processo</th>
                <th scope="col">Nome</th>
                <th scope="col">Turma</th>
                <th scope="col">Acções</th>
              </tr>
            </thead>
            <tbody>
              {alunos.map((a) => (
                <tr key={a.id}>
                  <td>{a.numeroProcesso}</td>
                  <td>{a.nome}</td>
                  <td>{a.turma.nome}</td>
                  <td>
                    <Link href={`/coordenador/alunos/${a.id}`}>Editar</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
