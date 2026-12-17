# 🎁 GitHub Wrapped

Retrospectiva em formato de *stories* (estilo Spotify Wrapped) da atividade pública de qualquer usuário do GitHub. Cada retrospectiva é calculada uma vez, salva no Supabase e ganha um link público para compartilhar.

Atividade Prática de Programação para Internet II (IFPI, ADS IV, 2026.2), feita com **Next.js 16 (App Router) + TypeScript + Supabase + API REST do GitHub**, publicada na Vercel.

- App publicado: `COLE_AQUI_A_URL_DA_VERCEL`
- Vídeo: `COLE_AQUI_O_LINK_DO_YOUTUBE`

## Funcionalidades

Home (gerar + mais vistos), capa `/[usuario]`, 5 telas (`numeros`, `linguagens`, `destaque`, `ritmo`, `resumo`), player de stories (barra, avanço automático de 7 s, clique e setas do teclado), reações (🔥 👏 😮), botão Atualizar, Ranking e modal Compartilhar. Bônus: avatares otimizados com `next/image`.

## Como rodar localmente

Requisitos: Node.js 20.9 ou superior (recomendado 22), npm, uma conta gratuita no [Supabase](https://supabase.com) e (opcional, mas recomendado) um token pessoal do GitHub.

1. **Instale as dependências**
   ```bash
   npm install
   ```
2. **Crie o banco**: no Supabase, crie um projeto e abra *SQL Editor*. Cole todo o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e execute.
3. **Configure as variáveis**
   ```bash
   cp .env.example .env.local
   ```
   Preencha o `.env.local` (tabela abaixo).
4. **Rode**
   ```bash
   npm run dev
   ```
   Abra http://localhost:3000, digite um usuário (ex.: `torvalds`) e clique em **Gerar Wrapped**.
5. **Build de produção (opcional)**: `npm run build && npm start`.

## Variáveis de ambiente

| Variável | Obrigatória | Onde obter | Observação |
|---|---|---|---|
| `GITHUB_TOKEN` | Recomendada | GitHub → Settings → Developer settings → Personal access tokens (sem permissões especiais) | Sem token o limite é 60 req/h; com token, 5.000 req/h. **Só servidor.** |
| `SUPABASE_URL` | Sim | Supabase → Project Settings → API → Project URL | |
| `SUPABASE_SECRET_KEY` | Sim | Supabase → Project Settings → API → chave secreta (`service_role`) | **Só servidor.** Ignora RLS: nunca expor. |
| `NEXT_PUBLIC_SITE_URL` | Sim | URL do site (`http://localhost:3000` local; URL da Vercel em produção) | Pública de propósito: só monta o link de compartilhar. Não é segredo. |

`GITHUB_TOKEN` e `SUPABASE_SECRET_KEY` nunca têm o prefixo `NEXT_PUBLIC_` e nunca são lidos em Client Components (`lib/supabase.ts` e `lib/github.ts` usam `server-only`, que quebra o build se forem importados no cliente).

## Deploy na Vercel

1. Suba o repositório no GitHub (público).
2. Na Vercel: *Add New → Project* → importe o repositório (framework detectado: Next.js).
3. Em *Environment Variables*, cadastre as 4 variáveis acima (use a URL da própria Vercel em `NEXT_PUBLIC_SITE_URL`).
4. *Deploy*. Teste gerando um Wrapped no site publicado.

## Requisito → arquivo(s)

| # | Recurso | Como foi atendido | Arquivo(s) |
|---|---|---|---|
| 1 | Sistema de Roteamento | Rotas estáticas `/` e `/ranking`; dinâmicas `/[usuario]` e `/[usuario]/[tela]`; route group `(site)`; intercepting route que abre "Compartilhar" como modal (slot `@modal` + `(.)compartilhar`) com a página completa como fallback | `app/(site)/page.tsx`, `app/(site)/ranking/page.tsx`, `app/(site)/[usuario]/page.tsx`, `app/(site)/[usuario]/[tela]/page.tsx`, `app/(site)/layout.tsx` (route group), `app/(site)/[usuario]/@modal/(.)compartilhar/page.tsx`, `app/(site)/[usuario]/@modal/default.tsx`, `app/(site)/[usuario]/@modal/[...catchAll]/page.tsx`, `app/(site)/[usuario]/compartilhar/page.tsx` |
| 2 | Sistema de Layouts | Layout raiz com `metadata` e `next/font` (Space Grotesk); layout do player em `[tela]` que persiste entre as telas, então a barra de progresso não remonta | `app/layout.tsx`, `app/(site)/[usuario]/[tela]/layout.tsx`, `components/Player.tsx`, `app/(site)/[usuario]/layout.tsx` (recebe `{modal}`) |
| 3 | Sistema de Navegação | `<Link>` entre telas, ranking e fechar modal; `useRouter` para o avanço automático (`setTimeout` + `router.push`), setas do teclado e `prefetch` | `components/Player.tsx`, `components/Telas.tsx`, `app/(site)/layout.tsx`, `app/(site)/[usuario]/@modal/(.)compartilhar/page.tsx` |
| 4 | Loading e Streaming | `loading.tsx` nas telas; dois `<Suspense>` independentes (Mais vistos / Mais reagidos) na Home e no Ranking | `app/(site)/[usuario]/[tela]/loading.tsx`, `app/(site)/page.tsx`, `app/(site)/ranking/page.tsx`, `components/Rankings.tsx` |
| 5 | Tratamento de Erros | `notFound()` com `not-found.tsx` próprio para usuário inexistente; `error.tsx` com "Tentar de novo" (falha ou limite da API) | `app/(site)/[usuario]/not-found.tsx`, `app/(site)/[usuario]/page.tsx`, `app/(site)/[usuario]/[tela]/page.tsx`, `app/(site)/[usuario]/[tela]/error.tsx`, `app/(site)/error.tsx`, `lib/github.ts` (404 → `null`; 403/429 → erro) |
| 6 | Server Components | Toda busca de dados em Server Components; `'use client'` só no player, nas reações, no formulário e nos `error.tsx` (exigência do Next) | `app/(site)/**/page.tsx`, `components/Telas.tsx`, `components/Rankings.tsx` (servidor); `components/Player.tsx`, `components/Reacoes.tsx`, `components/FormularioGerar.tsx` (cliente) |
| 7 | Busca de Dados | Funções em `lib/` chamam GitHub e Supabase no servidor; token em `Authorization` só no servidor; `server-only` impede import no cliente; métricas calculadas uma vez e lidas do banco | `lib/github.ts`, `lib/supabase.ts`, `lib/wrapped.ts`, `lib/ranking.ts`, `lib/wrapped-service.ts`, `lib/metrics.ts` |
| 8 | Sistema de Cache | `'use cache'` + `cacheLife` + `cacheTag` nas chamadas ao GitHub (`github-<usuario>`), no Wrapped/reações (`wrapped-<usuario>`) e no ranking (`ranking`); `cacheComponents: true` | `lib/github.ts`, `lib/wrapped.ts`, `lib/ranking.ts`, `next.config.ts` |
| 9 | Server Actions | `gerarWrapped` (valida, salva e `redirect`), `reagir` (com `useActionState` e estado pendente), `atualizarWrapped`; entrada validada; `updateTag` depois de salvar | `lib/actions.ts`, `lib/validacao.ts`, `components/FormularioGerar.tsx`, `components/Reacoes.tsx`, `components/Telas.tsx` (botão Atualizar) |
| 10 | API Routes | `GET /api/wrapped/[usuario]` devolve o JSON (404 se não existir); `POST /api/wrapped/[usuario]/view` registra visualização via `increment_views` | `app/api/wrapped/[usuario]/route.ts`, `app/api/wrapped/[usuario]/view/route.ts`, `supabase/schema.sql` |

Outros arquivos: `supabase/schema.sql` (script do banco), `PLANO.md` (plano e aprendizados), `AGENTS.md` (orientação ao agente de IA), `ROTEIRO-VIDEO.md` (roteiro do vídeo).

## Estrutura

```
app/
├── layout.tsx                         raiz: metadata + next/font
├── (site)/
│   ├── layout.tsx · page.tsx · error.tsx · ranking/page.tsx
│   └── [usuario]/
│       ├── layout.tsx                 recebe o slot {modal}
│       ├── page.tsx                   capa
│       ├── not-found.tsx
│       ├── compartilhar/page.tsx      página completa
│       ├── @modal/default.tsx · (.)compartilhar/page.tsx · [...catchAll]/page.tsx
│       └── [tela]/layout.tsx · loading.tsx · error.tsx · page.tsx
└── api/wrapped/[usuario]/route.ts · view/route.ts
components/  Player · Reacoes · FormularioGerar · Telas · Rankings · CartaoCompartilhar
lib/         github · metrics · supabase · wrapped · ranking · wrapped-service · actions · validacao · telas · tipos
supabase/    schema.sql
```

## Decisões e diferenças em relação ao enunciado

- **Cache do GitHub x botão Atualizar**: as funções `getPerfil/getRepos/getEventos` usam `'use cache'`; o botão Atualizar chama as versões "cruas" (`buscar*`), que ignoram o cache, regrava o Wrapped e invalida as tags com `updateTag`.
- **Tela Ritmo**: a API de eventos só cobre 30 dias (até 300 eventos); a tela avisa isso. Horários em Brasília.
- **Forks** não entram em estrelas, linguagens nem destaque.
- **Schema estendido**: além do script de partida, há a função `reacoes_por_tipo`, a view `wrapped_ranking` (views + reações numa consulta) e `revoke execute` nas funções, para que só o servidor as chame.
- **Slot `@modal/[...catchAll]`**: extra ao sugerido; garante que o modal feche ao navegar para outra tela.
- **Componentes de tela** ficam em `components/Telas.tsx` em vez de dentro de cada `page.tsx`.
