import Image from "next/image";
import Link from "next/link";
import { maisReagidos, maisVistos } from "@/lib/ranking";
import type { RankingItem } from "@/lib/tipos";
import s from "@/app/estilos.module.css";

function Lista({
  itens,
  rotulo,
  valor,
}: {
  itens: RankingItem[];
  rotulo: string;
  valor: (i: RankingItem) => number;
}) {
  if (itens.length === 0) {
    return <p className={s.vazio}>Ainda não há nada por aqui. Gere o primeiro Wrapped!</p>;
  }
  return (
    <ol className={s.lista}>
      {itens.map((item, i) => (
        <li key={item.id}>
          <Link href={`/${item.username}`} className={s.item}>
            <span className={s.pos}>{i + 1}</span>
            {item.avatar && (
              <Image
                src={item.avatar}
                alt=""
                width={36}
                height={36}
                className={s.avatarPeq}
              />
            )}
            <span className={s.nomeItem}>@{item.username}</span>
            <span className={s.metrica}>
              {valor(item)} {rotulo}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

// Cada componente async busca os próprios dados: dentro de <Suspense> eles carregam de forma
// independente (um não espera o outro).
export async function ListaMaisVistos({ limite }: { limite: number }) {
  const itens = await maisVistos(limite);
  return <Lista itens={itens} rotulo="views" valor={(i) => i.views} />;
}

export async function ListaMaisReagidos({ limite }: { limite: number }) {
  const itens = await maisReagidos(limite);
  return <Lista itens={itens} rotulo="reações" valor={(i) => i.reacoes} />;
}

export function EsqueletoLista() {
  return (
    <div className={s.lista} aria-busy="true" aria-label="Carregando">
      <div className={s.esqueleto} />
      <div className={s.esqueleto} />
      <div className={s.esqueleto} />
    </div>
  );
}
