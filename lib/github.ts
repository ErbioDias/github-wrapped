import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { GitHubEvento, GitHubRepo, GitHubUser } from "./tipos";

const BASE = "https://api.github.com";

// Chamada genérica. 404 vira null (usuário inexistente); 403/429 viram erro (limite da API),
// que chega ao error.tsx.
async function chamar<T>(caminho: string): Promise<T | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "github-wrapped",
  };
  // O token só existe no servidor e nunca chega ao navegador.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(`${BASE}${caminho}`, { headers });

  if (res.status === 404) return null;
  if (res.status === 403 || res.status === 429) {
    throw new Error("GitHub: limite de requisições da API atingido. Tente novamente mais tarde.");
  }
  if (!res.ok) {
    throw new Error(`GitHub: falha ao consultar a API (HTTP ${res.status}).`);
  }
  return (await res.json()) as T;
}

// ---------- Funções "cruas" (sem cache) ----------
// Usadas pelo botão "Atualizar", que precisa ignorar o cache.

export async function buscarPerfil(usuario: string): Promise<GitHubUser | null> {
  const p = await chamar<GitHubUser>(`/users/${encodeURIComponent(usuario)}`);
  if (!p) return null;
  return {
    login: p.login,
    name: p.name,
    avatar_url: p.avatar_url,
    html_url: p.html_url,
    bio: p.bio,
    followers: p.followers,
    public_repos: p.public_repos,
  };
}

export async function buscarRepos(usuario: string): Promise<GitHubRepo[]> {
  const repos = await chamar<GitHubRepo[]>(
    `/users/${encodeURIComponent(usuario)}/repos?per_page=100&sort=pushed`,
  );
  // guardamos só os campos necessários (menos dados no cache)
  return (repos ?? []).map((r) => ({
    name: r.name,
    description: r.description,
    html_url: r.html_url,
    stargazers_count: r.stargazers_count,
    language: r.language,
    fork: r.fork,
  }));
}

export async function buscarEventos(usuario: string): Promise<GitHubEvento[]> {
  // A API só devolve os últimos 30 dias, até 300 eventos (3 páginas de 100).
  const todos: GitHubEvento[] = [];
  for (let pagina = 1; pagina <= 3; pagina++) {
    const lote = await chamar<GitHubEvento[]>(
      `/users/${encodeURIComponent(usuario)}/events/public?per_page=100&page=${pagina}`,
    );
    if (!lote) break;
    todos.push(...lote.map((e) => ({ type: e.type, created_at: e.created_at })));
    if (lote.length < 100) break;
  }
  return todos;
}

// ---------- Funções com cache ('use cache' + cacheLife + cacheTag) ----------
// Os argumentos são strings (serializáveis) e a tag `github-<usuario>` permite invalidar tudo
// de um usuário de uma vez.

export async function getPerfil(usuario: string): Promise<GitHubUser | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(`github-${usuario}`);
  return buscarPerfil(usuario);
}

export async function getRepos(usuario: string): Promise<GitHubRepo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(`github-${usuario}`);
  return buscarRepos(usuario);
}

export async function getEventos(usuario: string): Promise<GitHubEvento[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(`github-${usuario}`);
  return buscarEventos(usuario);
}
