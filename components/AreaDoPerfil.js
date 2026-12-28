import Link from "next/link";
import { redirect } from "next/navigation";
import { verificarAcesso } from "@/lib/sessao";

// Página de um perfil: só quem tem esse perfil vê o menu.
// Cada opção é um texto (ainda por fazer) ou { texto, href } (já disponível).
export default async function AreaDoPerfil({ perfil, titulo, opcoes }) {
  const acesso = await verificarAcesso(perfil);

  if (acesso.estado === "sem-sessao") redirect("/");
  if (acesso.estado === "sem-permissao") return <SemPermissao />;

  return (
    <section className="cartao">
      <h1>{titulo}</h1>
      <p>
        Bem-vindo(a), {acesso.utilizador.nome}. Perfil: <strong>{acesso.utilizador.perfil}</strong>.
      </p>
      <nav aria-label="Menu do perfil">
        <ul className="menu">
          {opcoes.map((opcao) =>
            typeof opcao === "string" ? (
              <li key={opcao}>
                {opcao} <span className="em-breve">(em breve)</span>
              </li>
            ) : (
              <li key={opcao.href}>
                <Link href={opcao.href}>{opcao.texto}</Link>
              </li>
            )
          )}
        </ul>
      </nav>
    </section>
  );
}

export function SemPermissao() {
  return (
    <section className="cartao">
      <h1>Não tem permissão</h1>
      <p role="alert">Esta página não está disponível para o seu perfil.</p>
      <p>
        <Link href="/painel">Voltar à sua página</Link>
      </p>
    </section>
  );
}
