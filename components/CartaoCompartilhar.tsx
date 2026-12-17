import s from "@/app/estilos.module.css";

// Conteúdo de "Compartilhar", usado no modal (rota interceptada) e na página completa.
export function CartaoCompartilhar({ usuario }: { usuario: string }) {
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
  const link = `${site}/${usuario}`;
  const texto = encodeURIComponent(`Veja o meu GitHub Wrapped: ${link}`);

  return (
    <>
      <h2 className={s.h2}>Compartilhar o Wrapped de @{usuario}</h2>
      <p className={s.vazio}>Copie o link público abaixo ou envie direto:</p>
      <div className={s.caixaLink}>{link}</div>
      <div className={s.acoesResumo}>
        <a
          className={s.botao}
          href={`https://wa.me/?text=${texto}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <a
          className={s.botaoSec}
          href={`https://twitter.com/intent/tweet?text=${texto}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          X / Twitter
        </a>
      </div>
    </>
  );
}
