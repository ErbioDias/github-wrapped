import Link from "next/link";
import s from "@/app/estilos.module.css";

// Layout do route group (site): cabeçalho comum a todas as páginas públicas.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={s.topo}>
        <Link href="/" className={s.marca}>
          🎁 GitHub Wrapped
        </Link>
        <nav className={s.nav} aria-label="Principal">
          <Link href="/" className={s.link}>
            Início
          </Link>
          <Link href="/ranking" className={s.link}>
            Ranking
          </Link>
        </nav>
      </header>
      <main className={s.principal}>{children}</main>
    </>
  );
}
