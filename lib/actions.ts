"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "./supabase";
import { REACOES, USUARIO_RE, limparUsuario } from "./validacao";
import { buscarWrappedId, salvarWrapped } from "./wrapped-service";
import type { EstadoGerar, EstadoReacao, TipoReacao } from "./tipos";

function mensagemDeErro(e: unknown): string {
  if (e instanceof Error && /^(GitHub|Banco):/.test(e.message)) return e.message;
  return "Não foi possível gerar o Wrapped agora. Tente novamente em instantes.";
}

// Server Action 1: gera o Wrapped, salva no banco e redireciona para a capa.
// Usada com useActionState no formulário da Home.
export async function gerarWrapped(_anterior: EstadoGerar, formData: FormData): Promise<EstadoGerar> {
  const usuario = limparUsuario(formData.get("usuario"));

  // Validação da entrada (no servidor, onde ela não pode ser contornada)
  if (!USUARIO_RE.test(usuario)) {
    return {
      erro: "Digite um usuário válido do GitHub (letras, números e hífens, até 39 caracteres).",
      usuario,
    };
  }

  let resultado;
  try {
    resultado = await salvarWrapped(usuario);
  } catch (e) {
    return { erro: mensagemDeErro(e), usuario };
  }

  if (resultado.status === "nao-encontrado") {
    return { erro: `O usuário "${usuario}" não existe no GitHub.`, usuario };
  }

  // Depois de salvar, invalida o cache
  updateTag(`wrapped-${resultado.usuario}`);
  updateTag("ranking");

  // redirect() lança uma exceção interna: fica fora do try/catch
  redirect(`/${resultado.usuario}`);
}

// Versão simples (sem estado), usada na capa quando o usuário ainda não tem Wrapped.
export async function gerarWrappedDireto(formData: FormData): Promise<void> {
  const usuario = limparUsuario(formData.get("usuario"));
  if (!USUARIO_RE.test(usuario)) return;

  const resultado = await salvarWrapped(usuario); // erros (ex.: limite da API) vão ao error.tsx
  if (resultado.status === "nao-encontrado") return;

  updateTag(`wrapped-${resultado.usuario}`);
  updateTag("ranking");
  redirect(`/${resultado.usuario}`);
}

// Server Action 2: botão "Atualizar". Busca de novo no GitHub (ignorando o cache), regrava
// o Wrapped e invalida o que está em cache.
export async function atualizarWrapped(formData: FormData): Promise<void> {
  const usuario = limparUsuario(formData.get("usuario"));
  if (!USUARIO_RE.test(usuario)) return;

  const u = usuario.toLowerCase();
  const resultado = await salvarWrapped(u, { fresh: true });
  if (resultado.status === "nao-encontrado") return;

  updateTag(`github-${u}`);
  updateTag(`wrapped-${u}`);
  updateTag("ranking");
}

// Server Action 3: reação. Usada com useActionState (estado + pendente) no componente Reacoes.
export async function reagir(_anterior: EstadoReacao, formData: FormData): Promise<EstadoReacao> {
  const usuario = limparUsuario(formData.get("usuario"));
  const tipo = String(formData.get("kind") ?? "");

  if (!USUARIO_RE.test(usuario)) return { erro: "Usuário inválido." };
  if (!(REACOES as readonly string[]).includes(tipo)) return { erro: "Reação inválida." };

  try {
    const id = await buscarWrappedId(usuario);
    if (!id) return { erro: "Wrapped não encontrado." };

    const { error } = await supabase()
      .from("reactions")
      .insert({ wrapped_id: id, kind: tipo as TipoReacao });
    if (error) throw new Error(`Banco: ${error.message}`);
  } catch (e) {
    return { erro: mensagemDeErro(e) };
  }

  // Depois de salvar, invalida o cache: a contagem aparece na hora no resumo
  updateTag(`wrapped-${usuario.toLowerCase()}`);
  updateTag("ranking");
  return { ok: true };
}
