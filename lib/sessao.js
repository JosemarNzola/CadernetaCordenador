import crypto from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const NOME_COOKIE = "sessao";
const DURACAO_SEGUNDOS = 30 * 60; // RNF10: a sessão termina ao fim de 30 minutos

export const PAGINA_DO_PERFIL = {
  Administrador: "/administrador",
  Coordenador: "/coordenador",
  "Direcção": "/direccao",
};

function segredo() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) {
    throw new Error("Falta a variável SESSION_SECRET (mínimo 16 caracteres).");
  }
  return s;
}

function assinar(texto) {
  return crypto.createHmac("sha256", segredo()).update(texto).digest("base64url");
}

export async function criarSessao(utilizadorId) {
  const dados = Buffer.from(
    JSON.stringify({ id: utilizadorId, exp: Date.now() + DURACAO_SEGUNDOS * 1000 })
  ).toString("base64url");
  const valor = `${dados}.${assinar(dados)}`;

  const loja = await cookies();
  loja.set(NOME_COOKIE, valor, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACAO_SEGUNDOS,
  });
}

export async function terminarSessao() {
  const loja = await cookies();
  loja.delete(NOME_COOKIE);
}

// Devolve o utilizador com sessão válida (e o nome do perfil), ou null.
export async function utilizadorActual() {
  const loja = await cookies();
  const valor = loja.get(NOME_COOKIE)?.value;
  if (!valor || !valor.includes(".")) return null;

  const [dados, assinatura] = valor.split(".");
  const esperada = assinar(dados);
  const a = Buffer.from(assinatura);
  const b = Buffer.from(esperada);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  let conteudo;
  try {
    conteudo = JSON.parse(Buffer.from(dados, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (!conteudo.exp || conteudo.exp < Date.now()) return null;

  // Confirma na base de dados: o utilizador pode ter sido desactivado
  const utilizador = await prisma.utilizador.findUnique({
    where: { id: conteudo.id },
    include: { perfil: true },
  });
  if (!utilizador || !utilizador.activo) return null;

  return { id: utilizador.id, nome: utilizador.nome, perfil: utilizador.perfil.nome };
}

// Usado no início de cada página protegida (verificação no servidor — RNF09)
export async function verificarAcesso(perfilExigido) {
  const utilizador = await utilizadorActual();
  if (!utilizador) return { estado: "sem-sessao" };
  if (utilizador.perfil !== perfilExigido) return { estado: "sem-permissao", utilizador };
  return { estado: "ok", utilizador };
}
