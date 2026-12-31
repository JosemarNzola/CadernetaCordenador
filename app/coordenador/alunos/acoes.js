"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";

async function exigirCoordenador() {
  const acesso = await verificarAcesso("Coordenador");
  if (acesso.estado !== "ok") throw new Error("Não tem permissão.");
}

function lerCampos(formulario) {
  return {
    numeroProcesso: String(formulario.get("numeroProcesso") ?? "").trim(),
    nome: String(formulario.get("nome") ?? "").trim(),
    dataNascimento: String(formulario.get("dataNascimento") ?? ""),
    sexo: String(formulario.get("sexo") ?? ""),
    turmaId: Number(formulario.get("turmaId")),
  };
}

function validar(c) {
  if (!c.numeroProcesso || !c.nome || !c.dataNascimento || !c.sexo || !c.turmaId) {
    return "Preencha todos os campos.";
  }
  if (!/^\d{1,10}$/.test(c.numeroProcesso)) return "O número de processo deve ter só algarismos (até 10).";
  if (!["F", "M"].includes(c.sexo)) return "Escolha o sexo.";
  const data = new Date(c.dataNascimento);
  if (Number.isNaN(data.getTime()) || data > new Date()) return "A data de nascimento não é válida.";
  return null;
}

function dados(c) {
  return {
    numeroProcesso: c.numeroProcesso,
    nome: c.nome,
    dataNascimento: new Date(c.dataNascimento),
    sexo: c.sexo,
    turmaId: c.turmaId,
  };
}

export async function criarAluno(estadoAnterior, formulario) {
  await exigirCoordenador();
  const campos = lerCampos(formulario);
  const erro = validar(campos);
  if (erro) return { erro, campos };

  const existe = await prisma.aluno.findUnique({ where: { numeroProcesso: campos.numeroProcesso } });
  if (existe) return { erro: `Já existe um aluno com o número de processo ${campos.numeroProcesso}.`, campos };

  await prisma.aluno.create({ data: dados(campos) });
  revalidatePath("/coordenador/alunos");
  redirect("/coordenador/alunos?mensagem=criado");
}

export async function actualizarAluno(estadoAnterior, formulario) {
  await exigirCoordenador();
  const id = Number(formulario.get("id"));
  const campos = lerCampos(formulario);
  const erro = validar(campos);
  if (erro) return { erro, campos };

  const outro = await prisma.aluno.findUnique({ where: { numeroProcesso: campos.numeroProcesso } });
  if (outro && outro.id !== id) {
    return { erro: `Já existe um aluno com o número de processo ${campos.numeroProcesso}.`, campos };
  }

  await prisma.aluno.update({ where: { id }, data: dados(campos) });
  revalidatePath("/coordenador/alunos");
  redirect("/coordenador/alunos?mensagem=actualizado");
}
