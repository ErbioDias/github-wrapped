import s from "@/app/estilos.module.css";

// Recurso 4: mostrado enquanto a tela busca os dados (Suspense automático do segmento).
export default function CarregandoTela() {
  return (
    <>
      <p className={s.rotulo}>Carregando…</p>
      <div className={s.esqueleto} />
      <div className={s.esqueleto} />
      <div className={s.esqueleto} />
    </>
  );
}
