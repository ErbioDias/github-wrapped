import { Suspense } from "react";
import { FormularioGerar } from "@/components/FormularioGerar";
import { EsqueletoLista, ListaMaisReagidos, ListaMaisVistos } from "@/components/Rankings";
import s from "@/app/estilos.module.css";

export default function Home() {
  return (
    <>
      <section className={s.hero}>
        <h1 className={s.titulo}>
          Seu ano no GitHub,
          <br />
          em formato de stories.
        </h1>
        <p className={s.sub}>
          Digite um usuário do GitHub e veja a retrospectiva com números, linguagens, repositório
          destaque e ritmo de atividade.
        </p>
        <FormularioGerar />
      </section>

      <div className={`${s.secao} ${s.duasColunas}`}>
        <section>
          <h2 className={s.h2}>🔥 Mais vistos</h2>
          {/* Suspense independente 1 */}
          <Suspense fallback={<EsqueletoLista />}>
            <ListaMaisVistos limite={5} />
          </Suspense>
        </section>
        <section>
          <h2 className={s.h2}>👏 Mais reagidos</h2>
          {/* Suspense independente 2 */}
          <Suspense fallback={<EsqueletoLista />}>
            <ListaMaisReagidos limite={5} />
          </Suspense>
        </section>
      </div>
    </>
  );
}
