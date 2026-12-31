begin;
-- Apply once to an existing project after setup.sql. Historical rows are preserved.
create or replace function public.crew_check_day() returns trigger
language plpgsql set search_path='' as $$
begin
  if tg_op = 'INSERT' then
    if new.day is distinct from (statement_timestamp() at time zone 'Asia/Hong_Kong')::date then
      raise exception '只能打卡香港时间的今天。' using errcode='23514';
    end if;
  elsif new.day is distinct from old.day then
    raise exception '打卡日期不可修改。' using errcode='23514';
  end if;
  return new;
end;
$$;
drop trigger if exists crew_check_day on public.crew_records;
create trigger crew_check_day before insert or update of day on public.crew_records
for each row execute function public.crew_check_day();
commit;
