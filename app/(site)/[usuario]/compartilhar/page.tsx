import Link from "next/link";
import { Suspense } from "react";
import { CartaoCompartilhar } from "@/components/CartaoCompartilhar";
import s from "@/app/estilos.module.css";

type Props = { params: Promise<{ usuario: string }> };

// Mesma rota do modal, mas como página completa (acesso direto pela URL ou recarregando).
export default function PaginaCompartilhar({ params }: Props) {
  return (
    <Suspense fallback={<p className={s.carregando}>Carregando…</p>}>
      <Conteudo params={params} />
    </Suspense>
  );
}

async function Conteudo({ params }: Props) {
  const { usuario } = await params;
  return (
    <div className={`${s.paginaCompartilhar} ${s.cartaoResumo}`}>
      <CartaoCompartilhar usuario={usuario} />
      <Link href={`/${usuario}/resumo`} className={s.link}>
        ← Voltar ao resumo
      </Link>
    </div>
  );
}
