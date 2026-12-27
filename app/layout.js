import "./globals.css";

export const metadata = {
  title: "Caderneta Digital do Coordenador de Turno",
  description: "Gestão de turmas, alunos, ocorrências e medidas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>
        <a className="saltar" href="#conteudo">Saltar para o conteúdo</a>
        <header className="topo">
          <p className="marca">Caderneta Digital</p>
        </header>
        <main id="conteudo">{children}</main>
      </body>
    </html>
  );
}
