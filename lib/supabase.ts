import "server-only";
import { createClient } from "@supabase/supabase-js";

// Cliente do Supabase APENAS no servidor, com a chave secreta.
// Não depende de cookies(), então pode ser usado dentro de funções com 'use cache'.
export function supabase() {
  const url = process.env.SUPABASE_URL;
  const chave = process.env.SUPABASE_SECRET_KEY;

  if (!url || !chave) {
    throw new Error("Banco: variáveis SUPABASE_URL e SUPABASE_SECRET_KEY não configuradas.");
  }

  return createClient(url, chave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
