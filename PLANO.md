# PLANO.md — GitHub Wrapped (Next.js 16 + Supabase)

Plano de implementação com uma etapa por recurso do Next.js. Ao fim de cada etapa: rodar, testar, fazer um commit e preencher **"O que aprendi"** com as suas palavras (os textos abaixo são um ponto de partida; reescreva o que não refletir a sua experiência).

## Etapa 0 — Base
- `npx create-next-app@latest github-wrapped --yes` (TypeScript, App Router, Cache Components ligado).
- Instalar `@supabase/supabase-js` e `server-only`.
- Criar o projeto no Supabase e rodar `supabase/schema.sql`; preencher `.env.local`.
- Commit: `chore: projeto base e banco`

**O que aprendi:** _______________________________________________

## Etapa 1 — Roteamento
- Rotas: `/`, `/ranking`, `/[usuario]`, `/[usuario]/[tela]`; route group `(site)`.
- Intercepting route: slot `@modal` + `(.)compartilhar`, com `default.tsx` e a página completa em `compartilhar/page.tsx`.
- Commit: `feat: rotas e modal compartilhar`

**O que aprendi (rascunho):** a pasta define a URL; slots (`@modal`) não contam como segmento; `(.)` intercepta no mesmo nível e só vale em navegação suave (ao recarregar, aparece a página completa).

## Etapa 2 — Layouts
- `app/layout.tsx` com `metadata` e `next/font`.
- `[tela]/layout.tsx` com o Player, que não remonta entre as telas.
- Commit: `feat: layouts e player`

**O que aprendi (rascunho):** layouts persistem na navegação; por isso a barra de progresso fica fora de `page.tsx`.

## Etapa 3 — Navegação
- `<Link>` entre telas; `useRouter` no avanço automático (7 s) e nas setas do teclado.
- Commit: `feat: navegação e avanço automático`

**O que aprendi (rascunho):** `Link` faz prefetch; `useRouter` só existe em Client Component, então o player precisa de `'use client'`.

## Etapa 4 — Loading e Streaming
- `loading.tsx` em `[tela]`; dois `<Suspense>` independentes na Home e no Ranking.
- Commit: `feat: loading e streaming`

**O que aprendi (rascunho):** `loading.tsx` é um Suspense automático do segmento; Suspense separados deixam cada lista aparecer quando fica pronta.

## Etapa 5 — Erros
- `notFound()` + `not-found.tsx`; `error.tsx` com "Tentar de novo".
- Tratar 404 do GitHub como `null` e 403/429 como erro.
- Commit: `feat: tratamento de erros`

**O que aprendi (rascunho):** `error.tsx` precisa ser Client Component; "tentar de novo" combina `router.refresh()` e `reset()`.

## Etapa 6 — Server Components
- Páginas e telas no servidor; `'use client'` só em Player, Reacoes, FormularioGerar (e `error.tsx`).
- Commit: `refactor: fronteira servidor/cliente`

**O que aprendi:** _______________________________________________

## Etapa 7 — Busca de dados
- `lib/github.ts`, `lib/supabase.ts`, `lib/metrics.ts`, `lib/wrapped.ts`, `lib/wrapped-service.ts`.
- Métricas calculadas uma vez e gravadas em `wrapped.data` (jsonb).
- Commit: `feat: github + supabase no servidor`

**O que aprendi (rascunho):** `server-only` garante que segredos não vazem para o navegador; ler do banco poupa o limite da API.

## Etapa 8 — Cache
- `cacheComponents: true`; `'use cache'` + `cacheLife` + `cacheTag` no GitHub, no Wrapped e no ranking.
- Tags: `github-<usuario>`, `wrapped-<usuario>`, `ranking`.
- Commit: `feat: cache com tags`

**O que aprendi:** _______________________________________________ (aqui costuma estar a maior curva: com Cache Components, dados dinâmicos precisam estar dentro de `<Suspense>`).

## Etapa 9 — Server Actions
- `gerarWrapped` (valida, salva, `updateTag`, `redirect`), `reagir` (`useActionState`), `atualizarWrapped`.
- Commit: `feat: server actions`

**O que aprendi (rascunho):** `redirect()` lança uma exceção interna, então fica fora do `try/catch`; validar no servidor é obrigatório porque o formulário pode ser contornado.

## Etapa 10 — API Routes
- `GET /api/wrapped/[usuario]` e `POST /api/wrapped/[usuario]/view` (via `increment_views`).
- Commit: `feat: api routes`

**O que aprendi:** _______________________________________________

## Etapa 11 — Deploy e entrega
- Subir para o GitHub, importar na Vercel, cadastrar as variáveis, testar online.
- Gravar e publicar o vídeo (ver `ROTEIRO-VIDEO.md`); entregar os 3 links no Classroom.
