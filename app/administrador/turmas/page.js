import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import { apagarTurma } from "./acoes";

export const dynamic = "force-dynamic";

const MENSAGENS = {
  criada: ["ok", "Turma criada."],
  actualizada: ["ok", "Alterações guardadas."],
  apagada: ["ok", "Turma apagada."],
  "tem-alunos": ["erro", "Não é possível apagar esta turma porque tem alunos."],
};

export default async function PaginaTurmas({ searchParams }) {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const { mensagem } = await searchParams;
  const turmas = await prisma.turma.findMany({
    include: { turno: true, curso: true, classe: true },
    orderBy: [{ anoLectivo: "desc" }, { nome: "asc" }],
  });
  const [tipo, texto] = MENSAGENS[mensagem] ?? [];

  return (
    <section className="cartao">
      <p>
        <Link href="/administrador">← Área do Administrador</Link>
      </p>
      <h1>Turmas</h1>

      <nav aria-label="Estrutura da escola" className="separadores">
        <Link href="/administrador/estrutura/turnos">Turnos</Link>
        <Link href="/administrador/estrutura/cursos">Cursos</Link>
        <Link href="/administrador/estrutura/classes">Classes</Link>
        <Link href="/administrador/turmas" aria-current="page">Turmas</Link>
      </nav>

      {texto && <p className={tipo} role={tipo === "erro" ? "alert" : "status"}>{texto}</p>}

      <p>
        <Link className="botao" href="/administrador/turmas/nova">Nova turma</Link>
      </p>

      {turmas.length === 0 ? (
        <p>Ainda não há turmas registadas.</p>
      ) : (
        <div className="tabela-rolavel">
          <table>
            <caption className="so-leitor">Lista de turmas</caption>
            <thead>
              <tr>
                <th scope="col">Turma</th>
                <th scope="col">Ano lectivo</th>
                <th scope="col">Classe</th>
                <th scope="col">Curso</th>
                <th scope="col">Turno</th>
                <th scope="col">Acções</th>
              </tr>
            </thead>
            <tbody>
              {turmas.map((t) => (
                <tr key={t.id}>
                  <td>{t.nome}</td>
                  <td>{t.anoLectivo}</td>
                  <td>{t.classe.nome}</td>
                  <td>{t.curso.nome}</td>
                  <td>{t.turno.nome}</td>
                  <td className="accoes-linha">
                    <Link href={`/administrador/turmas/${t.id}`}>Editar</Link>
                    <form action={apagarTurma}>
                      <input type="hidden" name="id" value={t.id} />
                      <button type="submit" className="secundario">Apagar</button>
                    </form>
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
