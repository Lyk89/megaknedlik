-- MEGAKNEDLÍK – anonymní statistiky hraní (jen pro autora hry)
-- Spusť jednou v Supabase: SQL Editor → New query → vlož celý soubor → Run.
-- Hra smí do tabulky jen ZAPISOVAT. Číst ji může jen správce projektu (ty v Supabase).
-- Ukládá se: náhodné ID zařízení, přezdívka ze hry, verze, mapa, hrdina, výsledek hry,
-- zbraně/předměty a poškození. Neukládá se e-mail, heslo ani IP adresa.

create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  anon_id text not null check (char_length(anon_id) between 1 and 64),
  session text check (char_length(session) <= 16),
  type text not null check (type in ('open','run_start','run_end')),
  ver text check (char_length(ver) <= 10),
  name text check (char_length(name) <= 16),
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 8000)
);
create index if not exists events_created_idx on public.events (created_at);
create index if not exists events_type_idx on public.events (type);

alter table public.events enable row level security;
revoke all on public.events from anon, authenticated;
grant insert on public.events to anon;
drop policy if exists events_insert on public.events;
create policy events_insert on public.events for insert to anon with check (true);
-- Žádná politika pro SELECT => z prohlížeče data nikdo nepřečte.

-- Přehledy ve zvláštním schématu, které API nezveřejňuje.
create schema if not exists stats;
revoke all on schema stats from anon, authenticated;

create or replace view stats.daily as
select date_trunc('day', created_at)::date as den,
       count(distinct anon_id) as hracu,
       count(distinct session) as navstev,
       count(*) filter (where type = 'run_start') as her,
       count(*) filter (where type = 'run_end' and (data->>'win')::boolean) as vyher
from public.events group by 1 order by 1 desc;

create or replace view stats.players as
select anon_id, max(name) as prezdivka, min(created_at) as poprve, max(created_at) as naposledy,
       count(distinct session) as navstev, count(*) filter (where type = 'run_end') as her,
       sum((data->>'t')::int) filter (where type = 'run_end') as sekund_hrani,
       bool_or((data->>'touch')::boolean) as mobil
from public.events group by anon_id order by naposledy desc;

create or replace view stats.heroes as
select data->>'hero' as hrdina, count(*) as her,
       round(avg((data->>'t')::int)) as prumerny_cas_s, round(avg((data->>'k')::int)) as prumer_zabiti,
       round(100.0 * avg(case when (data->>'win')::boolean then 1 else 0 end), 1) as vyhry_procent
from public.events where type = 'run_end' group by 1 order by her desc;

create or replace view stats.maps as
select data->>'map' as mapa, data->>'mode' as rezim, count(*) as her,
       round(avg((data->>'t')::int)) as prumerny_cas_s,
       round(100.0 * avg(case when (data->>'win')::boolean then 1 else 0 end), 1) as vyhry_procent
from public.events where type = 'run_end' group by 1, 2 order by her desc;

create or replace view stats.weapons as
select split_part(w, ':', 1) as zbran, count(*) as her_se_zbrani,
       round(avg(split_part(w, ':', 2)::int), 1) as prumerna_uroven,
       count(*) filter (where w like '%e') as evoluci
from public.events, jsonb_array_elements_text(data->'wp') as w
where type = 'run_end' group by 1 order by her_se_zbrani desc;

create or replace view stats.weapon_damage as
select d.key as zdroj, count(*) as her, round(avg(d.value::numeric)) as prumerne_poskozeni
from public.events, jsonb_each_text(data->'dmg') as d
where type = 'run_end' group by 1 order by prumerne_poskozeni desc;

create or replace view stats.items as
select i as predmet, count(*) as kolikrat
from public.events, jsonb_array_elements_text(data->'it') as i
where type = 'run_end' group by 1 order by kolikrat desc;

create or replace view stats.passives as
select p.key as pasivka, count(*) as her, round(avg(p.value::int), 1) as prumerna_uroven
from public.events, jsonb_each_text(data->'ps') as p
where type = 'run_end' group by 1 order by her desc;

revoke all on all tables in schema stats from anon, authenticated;
