"use client";

import Link from "next/link";
import { useActionState } from "react";

export default function FormularioTurma({ accao, turnos, cursos, classes, turma }) {
  const [estado, enviar, aEnviar] = useActionState(accao, { erro: null, campos: null });
  const v = estado?.campos ?? {
    nome: turma?.nome ?? "",
    anoLectivo: turma?.anoLectivo ?? "2026/2027",
    turnoId: turma?.turnoId ?? "",
    cursoId: turma?.cursoId ?? "",
    classeId: turma?.classeId ?? "",
  };

  const lista = (id, nome, rotulo, opcoes, valor) => (
    <>
      <label htmlFor={id}>{rotulo}</label>
      <select id={id} name={nome} defaultValue={valor} required>
        <option value="" disabled>
          Escolha…
        </option>
        {opcoes.map((o) => (
          <option key={o.id} value={o.id}>
            {o.nome}
          </option>
        ))}
      </select>
    </>
  );

  return (
    <form action={enviar} className="formulario" noValidate>
      {estado?.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      {turma && <input type="hidden" name="id" value={turma.id} />}

      <label htmlFor="nome">Nome da turma</label>
      <input id="nome" name="nome" type="text" defaultValue={v.nome} aria-describedby="ajuda-nome" required />
      <p className="ajuda" id="ajuda-nome">Ex.: INF10A</p>

      <label htmlFor="anoLectivo">Ano lectivo</label>
      <input id="anoLectivo" name="anoLectivo" type="text" defaultValue={v.anoLectivo} aria-describedby="ajuda-ano" required />
      <p className="ajuda" id="ajuda-ano">Formato: 2026/2027</p>

      {lista("turnoId", "turnoId", "Turno", turnos, v.turnoId)}
      {lista("cursoId", "cursoId", "Curso", cursos, v.cursoId)}
      {lista("classeId", "classeId", "Classe", classes, v.classeId)}

      <div className="accoes">
        <button type="submit" disabled={aEnviar}>
          {aEnviar ? "A guardar…" : turma ? "Guardar alterações" : "Criar turma"}
        </button>
        <Link href="/administrador/turmas">Cancelar</Link>
      </div>
    </form>
  );
}
