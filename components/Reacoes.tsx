"use client";

import { useActionState } from "react";
import { reagir } from "@/lib/actions";
import type { Contagem, EstadoReacao } from "@/lib/tipos";
import s from "@/app/estilos.module.css";

const OPCOES = [
  { kind: "fogo", emoji: "🔥", rotulo: "Fogo" },
  { kind: "palmas", emoji: "👏", rotulo: "Palmas" },
  { kind: "uau", emoji: "😮", rotulo: "Uau" },
] as const;

const inicial: EstadoReacao = {};

export function Reacoes({ usuario, contagem }: { usuario: string; contagem: Contagem }) {
  const [estado, acao, pendente] = useActionState(reagir, inicial);

  return (
    <form action={acao}>
      <input type="hidden" name="usuario" value={usuario} />
      <div className={s.reacoes}>
        {OPCOES.map((o) => (
          <button
            key={o.kind}
            type="submit"
            name="kind"
            value={o.kind}
            className={s.btnReacao}
            disabled={pendente}
            aria-label={`Reagir com ${o.rotulo}`}
          >
            {o.emoji} {contagem[o.kind]}
          </button>
        ))}
      </div>
      <p className={s.nota} aria-live="polite">
        {pendente && "Enviando reação…"}
        {!pendente && estado.ok && "Valeu pela reação!"}
        {!pendente && estado.erro}
      </p>
    </form>
  );
}
