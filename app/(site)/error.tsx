"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";
import s from "@/app/estilos.module.css";

// Erro nas páginas do site (Home, Ranking, capa): geralmente banco fora do ar ou variáveis ausentes.
export default function ErroSite({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
  return (
    <div className={s.caixaErro}>
      <h1 className={s.h2}>Algo deu errado 😕</h1>
      <p className={s.vazio}>Não foi possível carregar esta página agora.</p>
      <button
        className={s.botao}
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
      >
        Tentar de novo
      </button>
    </div>
  );
}
