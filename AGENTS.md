# Instruções para agentes de IA

Este projeto usa **Next.js 16** (App Router) com **Cache Components** ligado (`cacheComponents: true`).

- Antes de escrever código, consulte a documentação da versão instalada em `node_modules/next/dist/docs/` (quando existir) ou em https://nextjs.org/docs. Não use APIs de versões antigas do Next.
- `params` e `searchParams` são **Promises** e devem receber `await`.
- Busca de dados só em Server Components e em `lib/`. `'use client'` apenas em `components/Player.tsx`, `components/Reacoes.tsx`, `components/FormularioGerar.tsx` e nos `error.tsx` (obrigatório do Next).
- Segredos (`GITHUB_TOKEN`, `SUPABASE_SECRET_KEY`) nunca levam `NEXT_PUBLIC_` e nunca são lidos em Client Components.
- Dentro de funções com `'use cache'` não se lê `cookies()` nem `headers()`.
- Tags de cache: `wrapped-<usuario>`, `github-<usuario>` e `ranking`. Invalide com `updateTag` dentro de Server Actions.
- Siga o `PLANO.md`: uma etapa por vez, com commit ao fim de cada uma.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
