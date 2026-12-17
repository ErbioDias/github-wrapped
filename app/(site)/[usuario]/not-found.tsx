import Link from "next/link";
import s from "@/app/estilos.module.css";

// Recurso 5: not-found próprio, mostrado quando notFound() é chamado
// (usuário inexistente no GitHub, tela inválida ou Wrapped não encontrado).
export default function UsuarioNaoEncontrado() {
  return (
    <div className={s.caixaErro}>
      <h1 className={s.h2}>Usuário não encontrado 🔍</h1>
      <p className={s.vazio}>
        Não achamos esse usuário no GitHub (ou esse Wrapped não existe). Confira o nome e tente
        gerar de novo.
      </p>
      <Link href="/" className={s.botao}>
        Voltar para o início
      </Link>
    </div>
  );
}
