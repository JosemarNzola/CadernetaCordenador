"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verificarAcesso } from "@/lib/sessao";

// Todas as acções verificam no servidor que quem as faz é Administrador (RNF09)
async function exigirAdministrador() {
  const acesso = await verificarAcesso("Administrador");
  if (acesso.estado !== "ok") throw new Error("Não tem permissão.");
  return acesso.utilizador;
}

function lerCampos(formulario) {
  return {
    nome: String(formulario.get("nome") ?? "").trim(),
    nomeUtilizador: String(formulario.get("nomeUtilizador") ?? "").trim().toLowerCase(),
    palavraPasse: String(formulario.get("palavraPasse") ?? ""),
    perfilId: Number(formulario.get("perfilId")),
  };
}

export async function criarUtilizador(estadoAnterior, formulario) {
  await exigirAdministrador();
  const campos = lerCampos(formulario);

  if (!campos.nome || !campos.nomeUtilizador || !campos.palavraPasse || !campos.perfilId) {
    return { erro: "Preencha todos os campos.", campos };
  }
  if (!/^[a-z0-9._-]{3,30}$/.test(campos.nomeUtilizador)) {
    return {
      erro: "O nome de utilizador deve ter entre 3 e 30 caracteres: letras, números, ponto, hífen ou sublinhado.",
      campos,
    };
  }
  if (campos.palavraPasse.length < 8) {
    return { erro: "A palavra-passe inicial deve ter pelo menos 8 caracteres.", campos };
  }

  const existe = await prisma.utilizador.findUnique({ where: { nomeUtilizador: campos.nomeUtilizador } });
  if (existe) {
    return { erro: `Já existe um utilizador com o nome «${campos.nomeUtilizador}». Escolha outro.`, campos };
  }

  await prisma.utilizador.create({
    data: {
      nome: campos.nome,
      nomeUtilizador: campos.nomeUtilizador,
      palavraPasse: await bcrypt.hash(campos.palavraPasse, 10),
      perfilId: campos.perfilId,
    },
  });

  revalidatePath("/administrador/utilizadores");
  redirect("/administrador/utilizadores?mensagem=criado");
}

export async function actualizarUtilizador(estadoAnterior, formulario) {
  await exigirAdministrador();
  const id = Number(formulario.get("id"));
  const campos = lerCampos(formulario);

  if (!campos.nome || !campos.perfilId) {
    return { erro: "Preencha o nome e o perfil.", campos };
  }
  if (campos.palavraPasse && campos.palavraPasse.length < 8) {
    return { erro: "A nova palavra-passe deve ter pelo menos 8 caracteres.", campos };
  }

  await prisma.utilizador.update({
    where: { id },
    data: {
      nome: campos.nome,
      perfilId: campos.perfilId,
      ...(campos.palavraPasse ? { palavraPasse: await bcrypt.hash(campos.palavraPasse, 10) } : {}),
    },
  });

  revalidatePath("/administrador/utilizadores");
  redirect("/administrador/utilizadores?mensagem=actualizado");
}

export async function alternarActivo(formulario) {
  const administrador = await exigirAdministrador();
  const id = Number(formulario.get("id"));

  if (id === administrador.id) {
    redirect("/administrador/utilizadores?mensagem=proprio");
  }

  const utilizador = await prisma.utilizador.findUnique({ where: { id } });
  if (utilizador) {
    await prisma.utilizador.update({ where: { id }, data: { activo: !utilizador.activo } });
  }

  revalidatePath("/administrador/utilizadores");
  redirect(`/administrador/utilizadores?mensagem=${utilizador?.activo ? "desactivado" : "activado"}`);
}
