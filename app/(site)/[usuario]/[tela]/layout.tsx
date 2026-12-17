import { Player } from "@/components/Player";

// Recurso 2: este layout persiste entre as telas (/numeros, /linguagens, ...). Como ele não
// remonta na navegação, a barra de progresso do Player não reinicia; só o {children} troca.
export default function TelaLayout({ children }: { children: React.ReactNode }) {
  return <Player>{children}</Player>;
}
