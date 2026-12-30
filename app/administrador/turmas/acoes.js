"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";

async function exigirAdministrador() {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado !== "ok") throw new Error("Não tem permissão.");
}

function lerCampos(formulario) {
  return {
    nome: String(formulario.get("nome") ?? "").trim().toUpperCase(),
    anoLectivo: String(formulario.get("anoLectivo") ?? "").trim(),
    turnoId: Number(formulario.get("turnoId")),
    cursoId: Number(formulario.get("cursoId")),
    classeId: Number(formulario.get("classeId")),
  };
}

function validar(campos) {
  if (!campos.nome || !campos.anoLectivo || !campos.turnoId || !campos.cursoId || !campos.classeId) {
    return "Preencha todos os campos.";
  }
  if (!/^\d{4}\/\d{4}$/.test(campos.anoLectivo)) {
    return "O ano lectivo deve ter o formato 2026/2027.";
  }
  return null;
}

export async function criarTurma(estadoAnterior, formulario) {
  await exigirAdministrador();
  const campos = lerCampos(formulario);
  const erro = validar(campos);
  if (erro) return { erro, campos };

  const existe = await prisma.turma.findUnique({
    where: { nome_anoLectivo: { nome: campos.nome, anoLectivo: campos.anoLectivo } },
  });
  if (existe) return { erro: `Já existe a turma ${campos.nome} em ${campos.anoLectivo}.`, campos };

  await prisma.turma.create({ data: campos });
  revalidatePath("/administrador/turmas");
  redirect("/administrador/turmas?mensagem=criada");
}

export async function actualizarTurma(estadoAnterior, formulario) {
  await exigirAdministrador();
  const id = Number(formulario.get("id"));
  const campos = lerCampos(formulario);
  const erro = validar(campos);
  if (erro) return { erro, campos };

  const outra = await prisma.turma.findUnique({
    where: { nome_anoLectivo: { nome: campos.nome, anoLectivo: campos.anoLectivo } },
  });
  if (outra && outra.id !== id) {
    return { erro: `Já existe a turma ${campos.nome} em ${campos.anoLectivo}.`, campos };
  }

  await prisma.turma.update({ where: { id }, data: campos });
  revalidatePath("/administrador/turmas");
  redirect("/administrador/turmas?mensagem=actualizada");
}

export async function apagarTurma(formulario) {
  await exigirAdministrador();
  const id = Number(formulario.get("id"));
  try {
    await prisma.turma.delete({ where: { id } });
  } catch (e) {
    // P2003: a turma ainda tem alunos associados (HU04)
    if (e?.code === "P2003") redirect("/administrador/turmas?mensagem=tem-alunos");
    throw e;
  }
  revalidatePath("/administrador/turmas");
  redirect("/administrador/turmas?mensagem=apagada");
}
