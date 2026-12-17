import type { Metadata } from "next";
import { Suspense } from "react";
import { EsqueletoLista, ListaMaisReagidos, ListaMaisVistos } from "@/components/Rankings";
import s from "@/app/estilos.module.css";

export const metadata: Metadata = { title: "Ranking" };

export default function Ranking() {
  return (
    <>
      <h1 className={s.titulo}>Ranking</h1>
      <p className={s.sub}>Os Wrappeds mais visitados e mais reagidos.</p>

      <div className={s.duasColunas}>
        <section>
          <h2 className={s.h2}>🔥 Mais vistos</h2>
          <Suspense fallback={<EsqueletoLista />}>
            <ListaMaisVistos limite={10} />
          </Suspense>
        </section>
        <section>
          <h2 className={s.h2}>👏 Mais reagidos</h2>
          <Suspense fallback={<EsqueletoLista />}>
            <ListaMaisReagidos limite={10} />
          </Suspense>
        </section>
      </div>
    </>
  );
}
