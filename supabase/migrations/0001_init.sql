-- Advently: calendars owned by users, read publicly through a function that
-- hides the doors that have not opened yet.

create extension if not exists pgcrypto;

-- Short URL-safe id for share links, e.g. /ro/c/k3Jx9PqA2m
create or replace function public.gen_slug(len int default 10)
returns text language sql volatile as $$
  select string_agg(
    substr('abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789',
           1 + (get_byte(gen_random_bytes(1), 0) % 56), 1), '')
  from generate_series(1, len);
$$;

create table public.calendars (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references auth.users(id) on delete cascade,
  slug        text not null unique default public.gen_slug(),
  title       text not null default '',
  to_name     text not null default '',
  from_name   text not null default '',
  theme       text not null default 'clasic'
              check (theme in ('clasic','zapada','polar','aur','padure')),
  locale      text not null default 'en',
  -- The first door opens on start_date, door n on start_date + (n - 1) days,
  -- measured in the calendar's own time zone.
  start_date  date not null,
  tz          text not null default 'Europe/Bucharest',
  days        jsonb not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index calendars_owner_idx on public.calendars (owner_id, created_at desc);

-- Size and abuse limits, enforced in the database so no client can skip them.
create or replace function public.calendars_guard()
returns trigger language plpgsql as $$
declare
  n_total int;
  n_recent int;
begin
  if length(new.title) > 80 or length(new.to_name) > 60 or length(new.from_name) > 60 then
    raise exception 'too_long' using errcode = 'check_violation';
  end if;
  if jsonb_typeof(new.days) <> 'array' or jsonb_array_length(new.days) <> 24 then
    raise exception 'days_must_have_24_entries' using errcode = 'check_violation';
  end if;
  if pg_column_size(new.days) > 120000 then
    raise exception 'calendar_too_large' using errcode = 'check_violation';
  end if;
  if exists (
    select 1 from jsonb_array_elements(new.days) x
    where length(coalesce(x->>'title', '')) > 120
       or length(coalesce(x->>'body', '')) > 3000
       or length(coalesce(x->>'url', '')) > 600
       or length(coalesce(x->>'code', '')) > 60
       or coalesce(x->>'kind', 'text') not in ('text','image','video','coupon')
  ) then
    raise exception 'day_too_long' using errcode = 'check_violation';
  end if;
  if tg_op = 'INSERT' or new.tz <> old.tz then
    if not exists (select 1 from pg_timezone_names where name = new.tz) then
      raise exception 'bad_timezone' using errcode = 'check_violation';
    end if;
  end if;
  if tg_op = 'INSERT' then
    select count(*) into n_total from public.calendars where owner_id = new.owner_id;
    if n_total >= 10 then
      raise exception 'calendar_limit_reached' using errcode = 'check_violation';
    end if;
    select count(*) into n_recent from public.calendars
      where owner_id = new.owner_id and created_at > now() - interval '1 hour';
    if n_recent >= 5 then
      raise exception 'rate_limited' using errcode = 'check_violation';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;

create trigger calendars_guard before insert or update on public.calendars
  for each row execute function public.calendars_guard();

alter table public.calendars enable row level security;

create policy "owners read own calendars" on public.calendars
  for select to authenticated using (owner_id = auth.uid());
create policy "owners create calendars" on public.calendars
  for insert to authenticated with check (owner_id = auth.uid());
create policy "owners update own calendars" on public.calendars
  for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "owners delete own calendars" on public.calendars
  for delete to authenticated using (owner_id = auth.uid());

-- Public view of a calendar: everything about it except the content of doors
-- that have not opened yet. Runs as the table owner so anonymous visitors can
-- call it without any table access. The owner may pass p_today to preview.
create or replace function public.public_calendar(p_slug text, p_today date default null)
returns jsonb
language plpgsql security definer
set search_path = public
as $$
declare
  c public.calendars;
  today date;
  is_owner boolean;
  d jsonb;
begin
  select * into c from public.calendars where slug = p_slug;
  if not found then
    return null;
  end if;
  is_owner := auth.uid() is not null and auth.uid() = c.owner_id;
  today := (now() at time zone c.tz)::date;
  if p_today is not null and is_owner then
    today := p_today;
  end if;
  select jsonb_agg(
           case when (today - c.start_date) >= (x->>'n')::int - 1
                then x
                else jsonb_build_object('n', (x->>'n')::int, 'locked', true)
           end
           order by (x->>'n')::int)
    into d
    from jsonb_array_elements(c.days) x;
  return jsonb_build_object(
    'id', c.id, 'slug', c.slug, 'title', c.title, 'to', c.to_name, 'from', c.from_name,
    'theme', c.theme, 'start', c.start_date, 'tz', c.tz, 'today', today,
    'owner', is_owner, 'days', coalesce(d, '[]'::jsonb));
end $$;

revoke all on function public.public_calendar(text, date) from public;
grant execute on function public.public_calendar(text, date) to anon, authenticated;
