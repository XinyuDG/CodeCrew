-- Run after setup.sql and today-only.sql. Existing members get a prompt on their next insert.
begin;

create table if not exists public.crew_plants (
  id integer generated always as identity primary key,
  owner uuid not null references public.crew_profiles(id) on delete cascade,
  kind text not null check (kind in ('sunflower','tomato','mimosa','cosmos','basil')),
  nickname text not null check (char_length(nickname) <= 16),
  planted_on date not null,
  first_day date not null,
  matured_on date,
  summary jsonb
);
alter table public.crew_plants add column if not exists retired_on date;
drop index if exists public.crew_one_growing_plant;
create unique index crew_one_growing_plant on public.crew_plants(owner)
  where matured_on is null and retired_on is null;

create table if not exists public.crew_garden_invites (
  owner uuid primary key references public.crew_profiles(id) on delete cascade,
  reason text not null check (reason in ('welcome','checkin','dismissed'))
);
alter table public.crew_plants enable row level security;
alter table public.crew_garden_invites enable row level security;
revoke all on public.crew_plants, public.crew_garden_invites from public, anon, authenticated;
grant select on public.crew_plants to anon, authenticated;
grant select, update(reason) on public.crew_garden_invites to authenticated;
drop policy if exists read_garden on public.crew_plants;
create policy read_garden on public.crew_plants for select to anon,authenticated using (true);
drop policy if exists own_invite on public.crew_garden_invites;
create policy own_invite on public.crew_garden_invites for select to authenticated
  using (owner=(select auth.uid()));
drop policy if exists dismiss_invite on public.crew_garden_invites;
create policy dismiss_invite on public.crew_garden_invites for update to authenticated
  using (owner=(select auth.uid())) with check (owner=(select auth.uid()) and reason='dismissed');

create or replace function public.crew_invite_gardener() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if tg_table_name='crew_profiles' then
    insert into public.crew_garden_invites values (new.id,'welcome') on conflict do nothing;
  else
    insert into public.crew_garden_invites values (new.owner,'checkin') on conflict do nothing;
  end if;
  return new;
end;
$$;
revoke all on function public.crew_invite_gardener() from public, anon, authenticated;
drop trigger if exists crew_welcome on public.crew_profiles;
create trigger crew_welcome after insert on public.crew_profiles
  for each row execute function public.crew_invite_gardener();
drop trigger if exists crew_first_water on public.crew_records;
create trigger crew_first_water after insert on public.crew_records
  for each row execute function public.crew_invite_gardener();

-- Replay distinct check-in dates for both collection and replacement.
create or replace function public.crew_plant_progress(plant public.crew_plants, today_hk date)
returns table(growth integer, dead boolean, last_day date, best integer, total integer)
language plpgsql set search_path='' as $$
declare
  entry record;
  gap integer;
  stress integer := 0;
  streak integer := 0;
begin
  growth := 0;
  dead := false;
  last_day := plant.first_day-1;
  best := 0;
  total := 0;
  for entry in
    select day, count(*) as solved from public.crew_records
    where owner=plant.owner and day between plant.first_day and today_hk
    group by day order by day
  loop
    gap := entry.day-last_day-1;
    if (growth<6 and gap>=3) or (growth between 6 and 9 and gap>=4) then
      dead := true;
      return next;
      return;
    end if;
    if growth>=10 then
      gap := case when gap>=5 then 4 when gap>=3 then 3 else gap end;
    end if;
    stress := greatest(stress,gap);
    if stress>0 then
      stress := stress-1;
    else
      growth := growth+1;
    end if;
    streak := case when entry.day=last_day+1 then streak+1 else 1 end;
    best := greatest(best,streak);
    total := total+entry.solved;
    last_day := entry.day;
    exit when growth=14;
  end loop;
  gap := today_hk-last_day-1;
  dead := (growth<6 and gap>=3) or (growth between 6 and 9 and gap>=4);
  return next;
end;
$$;
revoke all on function public.crew_plant_progress(public.crew_plants,date) from public,anon,authenticated;

create or replace function public.crew_sow(plant_kind text, plant_name text) returns void
language plpgsql security definer set search_path='' as $$
declare
  gardener uuid := auth.uid();
  today_hk date := (statement_timestamp() at time zone 'Asia/Hong_Kong')::date;
  first_water date;
  previous public.crew_plants%rowtype;
begin
  perform 1 from public.crew_profiles where id=gardener for update;
  if not found then raise exception '请先使用 GitHub 登录。'; end if;
  select * into previous from public.crew_plants
    where owner=gardener and matured_on is null and retired_on is null for update;
  if found and (select dead from public.crew_plant_progress(previous,today_hk)) then
    update public.crew_plants set retired_on=today_hk where id=previous.id;
  end if;
  -- A day that matured one plant cannot also grow the next one.
  select greatest(today_hk, max(matured_on)+1) into first_water
    from public.crew_plants where owner=gardener;
  insert into public.crew_plants(owner,kind,nickname,planted_on,first_day)
    values (gardener,plant_kind,trim(plant_name),today_hk,first_water);
  insert into public.crew_garden_invites values (gardener,'dismissed')
    on conflict(owner) do update set reason='dismissed';
end;
$$;

create or replace function public.crew_collect(plant_id integer) returns void
language plpgsql security definer set search_path='' as $$
declare
  plant public.crew_plants%rowtype;
  progress record;
  favorite text;
begin
  perform 1 from public.crew_profiles where id=auth.uid() for update;
  select * into plant from public.crew_plants
    where id=plant_id and owner=auth.uid() and matured_on is null and retired_on is null for update;
  if not found then raise exception '植物状态已更新，请刷新。'; end if;
  select * into progress from public.crew_plant_progress(plant,
    (statement_timestamp() at time zone 'Asia/Hong_Kong')::date);
  if progress.growth<14 then raise exception '植物尚未成熟。'; end if;
  select trim(tag) into favorite
    from public.crew_records r
    cross join lateral regexp_split_to_table(r.tags,'[,，、]') as tag
    where r.owner=plant.owner and r.day between plant.first_day and progress.last_day and trim(tag)<>''
    group by trim(tag) order by count(distinct r.id) desc,trim(tag) collate "C" limit 1;
  update public.crew_plants set matured_on=progress.last_day,
    summary=jsonb_build_object('total',progress.total,'best',progress.best,'tag',favorite)
    where id=plant_id;
end;
$$;
revoke all on function public.crew_sow(text,text), public.crew_collect(integer) from public,anon;
grant execute on function public.crew_sow(text,text), public.crew_collect(integer) to authenticated;
commit;
