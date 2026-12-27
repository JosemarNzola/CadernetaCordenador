import "./globals.css";
import { utilizadorActual } from "@/lib/sessao";
import { sair } from "./acoes";

export const metadata = {
  title: "Caderneta Digital do Coordenador de Turno",
  description: "Gestão de turmas, alunos, ocorrências e medidas",
};

export default async function RootLayout({ children }) {
  const utilizador = await utilizadorActual();

  return (
    <html lang="pt">
      <body>
        <a className="saltar" href="#conteudo">Saltar para o conteúdo</a>
        <header className="topo">
          <p className="marca">Caderneta Digital</p>
          {utilizador && (
            <form action={sair} className="sair">
              <span className="quem">{utilizador.nome}</span>
              <button type="submit">Sair</button>
            </form>
          )}
        </header>
        <main id="conteudo">{children}</main>
      </body>
    </html>
  );
}
