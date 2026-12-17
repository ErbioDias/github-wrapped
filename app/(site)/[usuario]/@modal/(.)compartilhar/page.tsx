import Link from "next/link";
import { Suspense } from "react";
import { CartaoCompartilhar } from "@/components/CartaoCompartilhar";
import s from "@/app/estilos.module.css";

type Props = { params: Promise<{ usuario: string }> };

// Recurso 1: intercepting route. Ao clicar em "Compartilhar" (navegação suave), a rota
// /[usuario]/compartilhar abre como modal por cima do player, que continua montado embaixo.
export default function ModalCompartilhar({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <Conteudo params={params} />
    </Suspense>
  );
}

async function Conteudo({ params }: Props) {
  const { usuario } = await params;
  const voltar = `/${usuario}/resumo`;
  return (
    <div className={s.modalFundo}>
      <Link href={voltar} className={s.modalFechar} aria-label="Fechar" />
      <div className={s.modal} role="dialog" aria-modal="true" aria-label="Compartilhar">
        <CartaoCompartilhar usuario={usuario} />
        <Link href={voltar} className={s.botaoSec}>
          Fechar
        </Link>
      </div>
    </div>
  );
}
