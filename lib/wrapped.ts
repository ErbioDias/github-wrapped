import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "./supabase";
import type { Contagem, WrappedRow } from "./tipos";

// Leitura do Wrapped salvo no banco (a mais recente do usuário).
// Cache com a tag `wrapped-<usuario>`: reagir e atualizar chamam updateTag com essa tag.
// `usuario` deve vir em minúsculas.
export async function getWrapped(usuario: string): Promise<WrappedRow | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(`wrapped-${usuario}`);

  const { data, error } = await supabase()
    .from("wrapped")
    .select("id, username, year, data, views, created_at, updated_at")
    .eq("username", usuario)
    .order("year", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(`Banco: ${error.message}`);
  return (data as WrappedRow | null) ?? null;
}

// Contagem de reações por tipo (mesma tag do Wrapped, para invalidar junto).
export async function getReacoes(wrappedId: string, usuario: string): Promise<Contagem> {
  "use cache";
  cacheLife("minutes");
  cacheTag(`wrapped-${usuario}`);

  const { data, error } = await supabase().rpc("reacoes_por_tipo", { w: wrappedId });
  if (error) throw new Error(`Banco: ${error.message}`);

  const contagem: Contagem = { fogo: 0, palmas: 0, uau: 0 };
  for (const linha of (data ?? []) as { kind: keyof Contagem; total: number }[]) {
    if (linha.kind in contagem) contagem[linha.kind] = linha.total;
  }
  return contagem;
}
