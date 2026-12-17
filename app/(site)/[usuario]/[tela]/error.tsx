"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";
import s from "@/app/estilos.module.css";

// Recurso 5: error boundary das telas. Recebe, por exemplo, o erro de limite da API do GitHub.
// (error.tsx precisa ser Client Component: é uma exigência do Next.)
export default function ErroTela({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();

  return (
    <>
      <p className={s.rotulo}>Ops…</p>
      <p className={s.texto}>
        Não foi possível carregar esta tela. Pode ser o limite de requisições da API do GitHub ou
        uma falha no banco.
      </p>
      <div>
        <button
          className={s.botao}
          onClick={() =>
            // refresh() busca de novo no servidor; reset() tenta renderizar o segmento outra vez
            startTransition(() => {
              router.refresh();
              reset();
            })
          }
        >
          Tentar de novo
        </button>
      </div>
    </>
  );
}
