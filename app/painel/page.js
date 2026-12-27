import { redirect } from "next/navigation";
import { utilizadorActual, PAGINA_DO_PERFIL } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export default async function Painel() {
  const utilizador = await utilizadorActual();
  if (!utilizador) redirect("/");
  redirect(PAGINA_DO_PERFIL[utilizador.perfil] ?? "/");
}
