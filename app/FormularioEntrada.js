"use client";

import { useActionState } from "react";
import { entrar } from "./acoes";

export default function FormularioEntrada() {
  const [estado, accao, aEnviar] = useActionState(entrar, { erro: null, nomeUtilizador: "" });

  return (
    <form action={accao} className="formulario" noValidate>
      {estado?.erro && (
        <p className="erro" role="alert" id="erro-entrada">
          {estado.erro}
        </p>
      )}

      <label htmlFor="nomeUtilizador">Nome de utilizador</label>
      <input
        id="nomeUtilizador"
        name="nomeUtilizador"
        type="text"
        autoComplete="username"
        defaultValue={estado?.nomeUtilizador ?? ""}
        aria-describedby={estado?.erro ? "erro-entrada" : undefined}
        required
      />

      <label htmlFor="palavraPasse">Palavra-passe</label>
      <input
        id="palavraPasse"
        name="palavraPasse"
        type="password"
        autoComplete="current-password"
        aria-describedby={estado?.erro ? "erro-entrada" : undefined}
        required
      />

      <button type="submit" disabled={aEnviar}>
        {aEnviar ? "A entrar…" : "Entrar"}
      </button>
    </form>
  );
}
