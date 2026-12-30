"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";
import { TIPOS } from "./tipos";

async function exigirAdministrador() {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado !== "ok") throw new Error("Não tem permissão.");
}

function modelo(tipo) {
  const config = TIPOS[tipo];
  if (!config) throw new Error("Tipo desconhecido.");
  return { config, tabela: prisma[config.modelo] };
}

function voltar(tipo, parametros) {
  revalidatePath(`/administrador/estrutura/${tipo}`);
  redirect(`/administrador/estrutura/${tipo}?${new URLSearchParams(parametros)}`);
}

export async function criarElemento(formulario) {
  await exigirAdministrador();
  const tipo = String(formulario.get("tipo"));
  const nome = String(formulario.get("nome") ?? "").trim();
  const { config, tabela } = modelo(tipo);

  if (!nome) voltar(tipo, { erro: "Escreva o nome antes de acrescentar." });
  if (await tabela.findUnique({ where: { nome } })) {
    voltar(tipo, { erro: `Já existe ${config.artigo} ${config.singular} «${nome}».` });
  }
  await tabela.create({ data: { nome } });
  voltar(tipo, { mensagem: `${config.Singular} «${nome}» acrescentad${config.genero}.` });
}

export async function renomearElemento(formulario) {
  await exigirAdministrador();
  const tipo = String(formulario.get("tipo"));
  const id = Number(formulario.get("id"));
  const nome = String(formulario.get("nome") ?? "").trim();
  const { config, tabela } = modelo(tipo);

  if (!nome) voltar(tipo, { erro: "O nome não pode ficar vazio." });
  const outro = await tabela.findUnique({ where: { nome } });
  if (outro && outro.id !== id) {
    voltar(tipo, { erro: `Já existe ${config.artigo} ${config.singular} «${nome}».` });
  }
  await tabela.update({ where: { id }, data: { nome } });
  voltar(tipo, { mensagem: "Alteração guardada." });
}

export async function apagarElemento(formulario) {
  await exigirAdministrador();
  const tipo = String(formulario.get("tipo"));
  const id = Number(formulario.get("id"));
  const { config, tabela } = modelo(tipo);

  const turmas = await prisma.turma.count({ where: { [config.campoTurma]: id } });
  if (turmas > 0) {
    voltar(tipo, {
      erro: `Não é possível apagar: há ${turmas} turma(s) que usam ${config.artigo === "o" ? "este" : "esta"} ${config.singular}.`,
    });
  }
  await tabela.delete({ where: { id } });
  voltar(tipo, { mensagem: `${config.Singular} apagad${config.genero}.` });
}
