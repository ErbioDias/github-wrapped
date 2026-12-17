"use client";

import { useActionState } from "react";
import { gerarWrapped } from "@/lib/actions";
import type { EstadoGerar } from "@/lib/tipos";
import s from "@/app/estilos.module.css";

const inicial: EstadoGerar = {};

export function FormularioGerar() {
  const [estado, acao, pendente] = useActionState(gerarWrapped, inicial);

  return (
    <form action={acao} className={s.form}>
      <input
        className={s.input}
        name="usuario"
        placeholder="usuário do GitHub (ex.: torvalds)"
        defaultValue={estado.usuario}
        autoComplete="off"
        maxLength={40}
        required
        aria-label="Usuário do GitHub"
      />
      <button className={s.botao} type="submit" disabled={pendente}>
        {pendente ? "Gerando…" : "Gerar Wrapped"}
      </button>
      {estado.erro && (
        <p className={s.erroMsg} role="alert">
          {estado.erro}
        </p>
      )}
    </form>
  );
}
