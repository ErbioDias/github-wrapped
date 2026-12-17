import "server-only";
import {
  buscarEventos,
  buscarPerfil,
  buscarRepos,
  getEventos,
  getPerfil,
  getRepos,
} from "./github";
import { calcularMetricas } from "./metrics";
import { supabase } from "./supabase";

type Resultado = { status: "ok" | "nao-encontrado"; usuario: string };

// Busca os dados no GitHub, calcula as métricas UMA vez e grava no banco (upsert por usuário+ano).
// fresh = true ignora o cache do GitHub (botão "Atualizar").
export async function salvarWrapped(
  usuario: string,
  opcoes: { fresh?: boolean } = {},
): Promise<Resultado> {
  const u = usuario.toLowerCase();

  const perfil = opcoes.fresh ? await buscarPerfil(u) : await getPerfil(u);
  if (!perfil) return { status: "nao-encontrado", usuario: u };

  const [repos, eventos] = opcoes.fresh
    ? await Promise.all([buscarRepos(u), buscarEventos(u)])
    : await Promise.all([getRepos(u), getEventos(u)]);

  const metricas = calcularMetricas(perfil, repos, eventos);
  const agora = new Date();

  // `views` não entra no payload: no upsert as visualizações existentes são preservadas.
  const { error } = await supabase()
    .from("wrapped")
    .upsert(
      {
        username: u,
        year: agora.getFullYear(),
        data: metricas,
        updated_at: agora.toISOString(),
      },
      { onConflict: "username,year" },
    );

  if (error) throw new Error(`Banco: ${error.message}`);
  return { status: "ok", usuario: u };
}

// Id do Wrapped direto no banco (sem cache), usado ao gravar reações.
export async function buscarWrappedId(usuario: string): Promise<string | null> {
  const { data, error } = await supabase()
    .from("wrapped")
    .select("id")
    .eq("username", usuario.toLowerCase())
    .order("year", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(`Banco: ${error.message}`);
  return (data as { id: string } | null)?.id ?? null;
}
