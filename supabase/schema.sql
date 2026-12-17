-- GitHub Wrapped: esquema do banco (execute no SQL Editor do Supabase)

create table if not exists wrapped (
  id uuid primary key default gen_random_uuid(),
  username text not null,
  year int not null,
  data jsonb not null,
  views int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (username, year)
);

create table if not exists reactions (
  id bigint generated always as identity primary key,
  wrapped_id uuid not null references wrapped(id) on delete cascade,
  kind text not null check (kind in ('fogo', 'palmas', 'uau')),
  created_at timestamptz not null default now()
);

create index if not exists reactions_wrapped_id_idx on reactions (wrapped_id);

-- leitura pública; escrita só pelo servidor (chave secreta ignora RLS)
alter table wrapped enable row level security;
alter table reactions enable row level security;

drop policy if exists "leitura publica" on wrapped;
drop policy if exists "leitura publica" on reactions;
create policy "leitura publica" on wrapped for select using (true);
create policy "leitura publica" on reactions for select using (true);

-- contador de visualizações sem condição de corrida
create or replace function increment_views(w uuid) returns void
language sql
set search_path = public
as $$
  update wrapped set views = views + 1 where id = w;
$$;

-- contagem de reações por tipo de um Wrapped
create or replace function reacoes_por_tipo(w uuid)
returns table (kind text, total int)
language sql stable
set search_path = public
as $$
  select r.kind, count(*)::int as total
  from reactions r
  where r.wrapped_id = w
  group by r.kind;
$$;

-- só o servidor (service_role) pode chamar as funções via RPC
revoke execute on function increment_views(uuid) from public, anon, authenticated;
revoke execute on function reacoes_por_tipo(uuid) from public, anon, authenticated;
grant execute on function increment_views(uuid) to service_role;
grant execute on function reacoes_por_tipo(uuid) to service_role;

-- visão usada pelo ranking (views + reações em uma consulta só)
create or replace view wrapped_ranking as
select
  w.id,
  w.username,
  w.year,
  w.views,
  w.data -> 'perfil' ->> 'nome' as nome,
  w.data -> 'perfil' ->> 'avatar' as avatar,
  count(r.id)::int as reacoes
from wrapped w
left join reactions r on r.wrapped_id = w.id
group by w.id;
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;