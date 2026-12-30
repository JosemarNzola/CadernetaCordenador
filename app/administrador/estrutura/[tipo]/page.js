import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { SemPermissao } from "@/components/AreaDoPerfil";
import { TIPOS } from "../tipos";
import { criarElemento, renomearElemento, apagarElemento } from "../acoes";

export const dynamic = "force-dynamic";

export default async function PaginaEstrutura({ params, searchParams }) {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  const { tipo } = await params;
  const config = TIPOS[tipo];
  if (!config) notFound();

  const { mensagem, erro } = await searchParams;
  const elementos = await prisma[config.modelo].findMany({
    orderBy: { nome: "asc" },
    include: { _count: { select: { turmas: true } } },
  });

  return (
    <section className="cartao">
      <p>
        <Link href="/administrador">← Área do Administrador</Link>
      </p>
      <h1>{config.titulo}</h1>

      <nav aria-label="Estrutura da escola" className="separadores">
        {Object.entries(TIPOS).map(([chave, t]) => (
          <Link key={chave} href={`/administrador/estrutura/${chave}`} aria-current={chave === tipo ? "page" : undefined}>
            {t.titulo}
          </Link>
        ))}
        <Link href="/administrador/turmas">Turmas</Link>
      </nav>

      {mensagem && <p className="ok" role="status">{mensagem}</p>}
      {erro && <p className="erro" role="alert">{erro}</p>}

      <form action={criarElemento} className="linha-formulario">
        <input type="hidden" name="tipo" value={tipo} />
        <label htmlFor="novo-nome">Nov{config.genero} {config.singular}</label>
        <input id="novo-nome" name="nome" type="text" placeholder={config.exemplo} required />
        <button type="submit">Acrescentar</button>
      </form>

      {elementos.length === 0 ? (
        <p>Ainda não há {config.titulo.toLowerCase()} registad{config.genero}s.</p>
      ) : (
        <div className="tabela-rolavel">
          <table>
            <caption className="so-leitor">{config.titulo}</caption>
            <thead>
              <tr>
                <th scope="col">Nome</th>
                <th scope="col">Turmas</th>
                <th scope="col">Acções</th>
              </tr>
            </thead>
            <tbody>
              {elementos.map((e) => (
                <tr key={e.id}>
                  <td>
                    <form action={renomearElemento} className="linha-formulario compacta">
                      <input type="hidden" name="tipo" value={tipo} />
                      <input type="hidden" name="id" value={e.id} />
                      <label className="so-leitor" htmlFor={`nome-${e.id}`}>
                        Nome d{config.genero} {config.singular}
                      </label>
                      <input id={`nome-${e.id}`} name="nome" type="text" defaultValue={e.nome} required />
                      <button type="submit" className="secundario">Guardar</button>
                    </form>
                  </td>
                  <td>{e._count.turmas}</td>
                  <td>
                    <form action={apagarElemento}>
                      <input type="hidden" name="tipo" value={tipo} />
                      <input type="hidden" name="id" value={e.id} />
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
