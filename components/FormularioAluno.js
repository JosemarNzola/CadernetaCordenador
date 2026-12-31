"use client";

import Link from "next/link";
import { useActionState } from "react";

export default function FormularioAluno({ accao, turmas, aluno }) {
  const [estado, enviar, aEnviar] = useActionState(accao, { erro: null, campos: null });
  const v = estado?.campos ?? {
    numeroProcesso: aluno?.numeroProcesso ?? "",
    nome: aluno?.nome ?? "",
    dataNascimento: aluno?.dataNascimento ?? "",
    sexo: aluno?.sexo ?? "",
    turmaId: aluno?.turmaId ?? "",
  };

  return (
    <form action={enviar} className="formulario" noValidate>
      {estado?.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      {aluno && <input type="hidden" name="id" value={aluno.id} />}

      <label htmlFor="numeroProcesso">Número de processo</label>
      <input id="numeroProcesso" name="numeroProcesso" type="text" inputMode="numeric" defaultValue={v.numeroProcesso} required />

      <label htmlFor="nome">Nome completo</label>
      <input id="nome" name="nome" type="text" defaultValue={v.nome} aria-describedby="ajuda-nome" required />
      <p className="ajuda" id="ajuda-nome">Use apenas dados fictícios.</p>

      <label htmlFor="dataNascimento">Data de nascimento</label>
      <input id="dataNascimento" name="dataNascimento" type="date" defaultValue={v.dataNascimento} required />

      <fieldset className="grupo-opcoes">
        <legend>Sexo</legend>
        <label>
          <input type="radio" name="sexo" value="F" defaultChecked={v.sexo === "F"} /> Feminino
        </label>
        <label>
          <input type="radio" name="sexo" value="M" defaultChecked={v.sexo === "M"} /> Masculino
        </label>
      </fieldset>

      <label htmlFor="turmaId">Turma</label>
      <select id="turmaId" name="turmaId" defaultValue={v.turmaId} required>
        <option value="" disabled>
          Escolha a turma…
        </option>
        {turmas.map((t) => (
          <option key={t.id} value={t.id}>
            {t.nome} ({t.anoLectivo})
          </option>
        ))}
      </select>

      <div className="accoes">
        <button type="submit" disabled={aEnviar}>
          {aEnviar ? "A guardar…" : aluno ? "Guardar alterações" : "Registar aluno"}
        </button>
        <Link href="/coordenador/alunos">Cancelar</Link>
      </div>
    </form>
  );
}
