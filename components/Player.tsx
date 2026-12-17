"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { DURACAO_SEGUNDOS, TELAS, TITULOS } from "@/lib/telas";
import s from "@/app/estilos.module.css";

// Player de stories. Ele vive no layout de [tela], então NÃO remonta quando a tela muda:
// a barra de progresso continua no mesmo lugar e só o conteúdo (children) troca.
export function Player({ children }: { children: React.ReactNode }) {
  const { usuario, tela } = useParams<{ usuario: string; tela?: string }>();
  const router = useRouter();

  // Quando o modal "Compartilhar" está aberto a URL deixa de ter [tela];
  // guardamos a última tela para a barra continuar certa e pausamos o avanço.
  const ultimaTela = useRef<string | undefined>(tela);
  if (tela) ultimaTela.current = tela;
  const modalAberto = !tela;
  const telaAtual = tela ?? ultimaTela.current ?? "";

  const indice = TELAS.findIndex((t) => t === telaAtual);
  const anterior = indice > 0 ? TELAS[indice - 1] : null;
  const proxima = indice >= 0 && indice < TELAS.length - 1 ? TELAS[indice + 1] : null;
  const base = `/${usuario}`;

  // Registra a visualização uma vez por sessão do navegador
  useEffect(() => {
    try {
      const chave = `visto-${usuario}`;
      if (sessionStorage.getItem(chave)) return;
      sessionStorage.setItem(chave, "1");
    } catch {
      // sem sessionStorage: registra mesmo assim
    }
    fetch(`/api/wrapped/${usuario}/view`, { method: "POST" }).catch(() => {});
  }, [usuario]);

  // Avanço automático a cada DURACAO_SEGUNDOS (useRouter)
  useEffect(() => {
    if (!proxima || modalAberto) return;
    router.prefetch(`${base}/${proxima}`);
    const timer = setTimeout(() => router.push(`${base}/${proxima}`), DURACAO_SEGUNDOS * 1000);
    return () => clearTimeout(timer);
  }, [proxima, modalAberto, base, router]);

  // Setas do teclado (useRouter)
  useEffect(() => {
    if (modalAberto) return;
    function aoTeclar(e: KeyboardEvent) {
      const alvo = e.target as HTMLElement | null;
      if (alvo && ["INPUT", "TEXTAREA", "SELECT"].includes(alvo.tagName)) return;
      if (e.key === "ArrowRight" && proxima) router.push(`${base}/${proxima}`);
      if (e.key === "ArrowLeft" && anterior) router.push(`${base}/${anterior}`);
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [anterior, proxima, modalAberto, base, router]);

  return (
    <div className={s.stories}>
      <div className={s.barras} aria-hidden="true">
        {TELAS.map((t, i) => {
          const completa = i < indice || (i === indice && !proxima);
          const ativa = i === indice && !!proxima && !modalAberto;
          return (
            <div key={t} className={s.barra}>
              <div
                className={`${s.preenchida} ${completa ? s.completa : ""} ${ativa ? s.ativa : ""}`}
                style={{ animationDuration: `${DURACAO_SEGUNDOS}s` }}
              />
            </div>
          );
        })}
      </div>

      <div className={s.topoStories}>
        <Link href={base}>@{usuario}</Link>
        <span>{TITULOS[telaAtual as keyof typeof TITULOS] ?? ""}</span>
      </div>

      <div className={s.palco}>{children}</div>

      {anterior && (
        <Link
          href={`${base}/${anterior}`}
          className={`${s.zona} ${s.zonaEsq}`}
          aria-label="Tela anterior"
        />
      )}
      {proxima && (
        <Link
          href={`${base}/${proxima}`}
          className={`${s.zona} ${s.zonaDir}`}
          aria-label="Próxima tela"
        />
      )}

      <nav className={s.navStories} aria-label="Navegação entre telas">
        {anterior ? (
          <Link href={`${base}/${anterior}`} className={s.link}>
            ← Voltar
          </Link>
        ) : (
          <span />
        )}
        {proxima ? (
          <Link href={`${base}/${proxima}`} className={s.link}>
            Avançar →
          </Link>
        ) : (
          <Link href="/ranking" className={s.link}>
            Ver ranking →
          </Link>
        )}
      </nav>
    </div>
  );
}
