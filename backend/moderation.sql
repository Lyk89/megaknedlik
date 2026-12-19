-- MEGAKNEDLÍK 0.19 – hlášení chyb, pády hry a moderace chatu
-- Spusť jednou v Supabase: SQL Editor → New query → vlož celý soubor → Run.
-- Předpokládá, že už je spuštěný backend/analytics.sql (tabulka public.events a schéma stats).

-- 1) Tabulka events nově přijímá i hlášení chyb, automatické pády a nahlášené zprávy z chatu.
alter table public.events drop constraint if exists events_type_check;
alter table public.events add constraint events_type_check
  check (type in ('open','run_start','run_end','bug','error','report'));

-- 2) Seznam hráčů se zablokovaným chatem. Hra ho jen čte; přidáváš a mažeš ho ty.
create table if not exists public.chat_bans (
  anon_id text primary key,
  reason text,
  until timestamptz,            -- null = natrvalo
  created_at timestamptz not null default now()
);
alter table public.chat_bans enable row level security;
revoke all on public.chat_bans from anon, authenticated;
grant select on public.chat_bans to anon;
drop policy if exists chat_bans_read on public.chat_bans;
create policy chat_bans_read on public.chat_bans for select to anon using (true);

-- 3) Přehledy pro tebe
create or replace view stats.bugs as
select created_at as kdy, name as prezdivka, data->>'kind' as typ, data->>'text' as popis,
       data->'tech'->>'ver' as verze, data->'tech'->>'map' as mapa, data->'tech'->>'fps' as fps,
       data->'tech'->>'ua' as prohlizec, anon_id
from public.events where type = 'bug' order by created_at desc;

create or replace view stats.errors as
select data->>'msg' as chyba, data->>'at' as misto, count(*) as kolikrat, count(distinct anon_id) as hracu,
       max(created_at) as naposledy, max(ver) as verze, max(data->>'stack') as stack
from public.events where type = 'error' group by 1, 2 order by naposledy desc;

create or replace view stats.reports as
select e.created_at as kdy, e.name as nahlasil, e.data->>'reported_name' as nahlaseny,
       e.data->>'reported_anon' as nahlaseny_anon_id, e.data->>'text' as zprava,
       e.data->'recent' as posledni_zpravy, (b.anon_id is not null) as uz_zablokovan
from public.events e left join public.chat_bans b on b.anon_id = e.data->>'reported_anon'
where e.type = 'report' order by e.created_at desc;

create or replace view stats.performance as
select data->>'q' as kvalita, count(*) as her, round(avg((data->>'fps')::numeric)) as prumer_fps,
       count(*) filter (where (data->>'fps')::int < 30) as her_pod_30_fps
from public.events where type = 'run_end' and data ? 'fps' group by 1 order by her desc;

revoke all on all tables in schema stats from anon, authenticated;

-- Zablokování hráče (anon_id zkopíruj ze stats.reports):
--   insert into public.chat_bans (anon_id, reason, until) values ('ID', 'sprosté zprávy', now() + interval '7 days');
-- Odblokování:
--   delete from public.chat_bans where anon_id = 'ID';
