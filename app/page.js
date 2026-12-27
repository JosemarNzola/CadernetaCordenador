import { redirect } from "next/navigation";
import { utilizadorActual } from "@/lib/sessao";
import FormularioEntrada from "./FormularioEntrada";

export const dynamic = "force-dynamic";

export default async function PaginaEntrada() {
  if (await utilizadorActual()) redirect("/painel");

  return (
    <section className="cartao cartao-estreito">
      <h1>Entrar</h1>
      <p>Caderneta Digital do Coordenador de Turno</p>
      <FormularioEntrada />
    </section>
  );
}
