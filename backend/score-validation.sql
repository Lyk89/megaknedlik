-- Volitelná migrace pro správce Supabase. Nebyla spuštěna na živém projektu.
-- Základní kontrola tvaru NOVÝCH výsledků; NEPROKAZUJE pravost výsledku.
-- Staré řádky zůstanou zachovány. Před nasazením zálohujte tabulku a ověřte
-- stávající RLS politiky. Pro soutěžní žebříček použijte serverovou simulaci.
begin;
alter table public.scores enable row level security;
alter table public.scores drop constraint if exists scores_011_payload;
alter table public.scores add constraint scores_011_payload check (
  name is not null and char_length(btrim(name)) between 1 and 16
  and hero is not null and char_length(btrim(hero)) between 1 and 40
  and time_s is not null and time_s between 0 and 3600
  and score is not null and score between 0 and 10000000
  and kills is not null and kills between 0 and 1000000
  and level is not null and level between 1 and 10000
  and mode is not null and mode in ('solo','coop')
) not valid;
-- Zabrání úpravě a mazání cizích výsledků veřejnými rolemi. Čtení a
-- stávající povolené vkládání se nemění. Revokace předpokládá append-only žebříček.
revoke update, delete, truncate on public.scores from anon, authenticated;
commit;
