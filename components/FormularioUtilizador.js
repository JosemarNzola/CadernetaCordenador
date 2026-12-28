"use client";

import Link from "next/link";
import { useActionState } from "react";

// Formulário usado para criar (sem utilizador) e para editar (com utilizador)
export default function FormularioUtilizador({ accao, perfis, utilizador }) {
  const aEditar = Boolean(utilizador);
  const [estado, enviar, aEnviar] = useActionState(accao, { erro: null, campos: null });
  const valores = estado?.campos ?? {
    nome: utilizador?.nome ?? "",
    nomeUtilizador: utilizador?.nomeUtilizador ?? "",
    perfilId: utilizador?.perfilId ?? "",
  };

  return (
    <form action={enviar} className="formulario" noValidate>
      {estado?.erro && (
        <p className="erro" role="alert" id="erro-utilizador">
          {estado.erro}
        </p>
      )}

      {aEditar && <input type="hidden" name="id" value={utilizador.id} />}

      <label htmlFor="nome">Nome completo</label>
      <input id="nome" name="nome" type="text" defaultValue={valores.nome} required />

      <label htmlFor="nomeUtilizador">Nome de utilizador</label>
      {aEditar ? (
        <>
          <input id="nomeUtilizador" type="text" value={utilizador.nomeUtilizador} readOnly aria-readonly="true" />
          <input type="hidden" name="nomeUtilizador" value={utilizador.nomeUtilizador} />
        </>
      ) : (
        <input
          id="nomeUtilizador"
          name="nomeUtilizador"
          type="text"
          autoComplete="off"
          defaultValue={valores.nomeUtilizador}
          aria-describedby="ajuda-nome-utilizador"
          required
        />
      )}
      {!aEditar && (
        <p className="ajuda" id="ajuda-nome-utilizador">
          Entre 3 e 30 caracteres: letras minúsculas, números, ponto, hífen ou sublinhado.
        </p>
      )}

      <label htmlFor="palavraPasse">{aEditar ? "Nova palavra-passe (opcional)" : "Palavra-passe inicial"}</label>
      <input
        id="palavraPasse"
        name="palavraPasse"
        type="password"
        autoComplete="new-password"
        aria-describedby="ajuda-palavra-passe"
        required={!aEditar}
      />
      <p className="ajuda" id="ajuda-palavra-passe">
        {aEditar ? "Deixe em branco para manter a actual. " : ""}Mínimo de 8 caracteres.
      </p>

      <label htmlFor="perfilId">Perfil</label>
      <select id="perfilId" name="perfilId" defaultValue={valores.perfilId} required>
        <option value="" disabled>
          Escolha um perfil
        </option>
        {perfis.map((perfil) => (
          <option key={perfil.id} value={perfil.id}>
            {perfil.nome}
          </option>
        ))}
      </select>

      <div className="accoes">
        <button type="submit" disabled={aEnviar}>
          {aEnviar ? "A guardar…" : aEditar ? "Guardar alterações" : "Criar utilizador"}
        </button>
        <Link href="/administrador/utilizadores">Cancelar</Link>
      </div>
    </form>
  );
}
