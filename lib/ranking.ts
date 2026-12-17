import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "./supabase";
import type { RankingItem } from "./tipos";

// Ranking em cache (tag `ranking`), invalidado quando alguém gera, atualiza ou reage.

export async function maisVistos(limite: number): Promise<RankingItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("ranking");

  const { data, error } = await supabase()
    .from("wrapped_ranking")
    .select("*")
    .order("views", { ascending: false })
    .limit(limite);

  if (error) throw new Error(`Banco: ${error.message}`);
  return (data ?? []) as RankingItem[];
}

export async function maisReagidos(limite: number): Promise<RankingItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("ranking");

  const { data, error } = await supabase()
    .from("wrapped_ranking")
    .select("*")
    .gt("reacoes", 0)
    .order("reacoes", { ascending: false })
    .order("views", { ascending: false })
    .limit(limite);

  if (error) throw new Error(`Banco: ${error.message}`);
  return (data ?? []) as RankingItem[];
}
