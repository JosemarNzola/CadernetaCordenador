"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { criarSessao, terminarSessao } from "@/lib/sessao";

const MENSAGEM_ERRO = "Nome de utilizador ou palavra-passe incorrectos.";

export async function entrar(estadoAnterior, formulario) {
  const nomeUtilizador = String(formulario.get("nomeUtilizador") ?? "").trim();
  const palavraPasse = String(formulario.get("palavraPasse") ?? "");

  if (!nomeUtilizador || !palavraPasse) {
    return { erro: "Preencha o nome de utilizador e a palavra-passe.", nomeUtilizador };
  }

  const utilizador = await prisma.utilizador.findUnique({ where: { nomeUtilizador } });
  const valida = utilizador ? await bcrypt.compare(palavraPasse, utilizador.palavraPasse) : false;

  if (!utilizador || !valida || !utilizador.activo) {
    return { erro: MENSAGEM_ERRO, nomeUtilizador };
  }

  await criarSessao(utilizador.id);
  redirect("/painel");
}

export async function sair() {
  await terminarSessao();
  redirect("/");
}
