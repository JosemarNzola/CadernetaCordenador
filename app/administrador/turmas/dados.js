import { prisma } from "@/lib/prisma";

export async function listasDaEstrutura() {
  const [turnos, cursos, classes] = await Promise.all([
    prisma.turno.findMany({ orderBy: { nome: "asc" } }),
    prisma.curso.findMany({ orderBy: { nome: "asc" } }),
    prisma.classe.findMany({ orderBy: { nome: "asc" } }),
  ]);
  return { turnos, cursos, classes };
}
