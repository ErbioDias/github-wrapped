import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { atualizarWrapped, gerarWrappedDireto } from "@/lib/actions";
import { getPerfil } from "@/lib/github";
import { USUARIO_RE } from "@/lib/validacao";
import { getWrapped } from "@/lib/wrapped";
import s from "@/app/estilos.module.css";

type Props = { params: Promise<{ usuario: string }> };

// A página em si é síncrona; a leitura de `params` e do banco fica dentro do <Suspense>
// (com Cache Components, dados em tempo de requisição precisam de uma fronteira de Suspense).
export default function Capa({ params }: Props) {
  return (
    <Suspense fallback={<p className={s.carregando}>Carregando Wrapped…</p>}>
      <CapaConteudo params={params} />
    </Suspense>
  );
}

async function CapaConteudo({ params }: Props) {
  const { usuario } = await params;
  if (!USUARIO_RE.test(usuario)) notFound();
  const u = usuario.toLowerCase();

  const wrapped = await getWrapped(u);

  // Sem Wrapped salvo: se o usuário não existe no GitHub (404 da API) -> notFound().
  if (!wrapped) {
    const perfil = await getPerfil(u);
    if (!perfil) notFound();

    return (
      <div className={s.capa}>
        <Image src={perfil.avatar_url} alt="" width={120} height={120} className={s.avatarGrande} />
        <h1 className={s.h2}>@{perfil.login} ainda não tem Wrapped</h1>
        <form action={gerarWrappedDireto}>
          <input type="hidden" name="usuario" value={u} />
          <button type="submit" className={s.botao}>
            Gerar Wrapped
          </button>
        </form>
      </div>
    );
  }

  const m = wrapped.data;
  return (
    <div className={s.capa}>
      <Image src={m.perfil.avatar} alt="" width={160} height={160} className={s.avatarGrande} priority />
      <h1 className={s.h2}>{m.perfil.nome}</h1>
      <p className={s.vazio}>@{m.perfil.login}</p>
      <div className={s.ano}>{wrapped.year}</div>
      <p className={s.rotulo}>Seu GitHub Wrapped</p>
      <div className={s.acoesCapa}>
        <Link href={`/${wrapped.username}/numeros`} className={s.botao}>
          Começar
        </Link>
        <form action={atualizarWrapped}>
          <input type="hidden" name="usuario" value={wrapped.username} />
          <button type="submit" className={s.botaoSec}>
            Atualizar dados
          </button>
        </form>
      </div>
    </div>
  );
}
