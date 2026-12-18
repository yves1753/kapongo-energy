-- Kapongo Energy public website.
-- Apply this only to a Supabase project dedicated to the website.
-- Do not apply it to an unrelated product database.

create extension if not exists pgcrypto;

create table if not exists public.kapongo_admins (
  email text primary key
);

alter table public.kapongo_admins enable row level security;

insert into public.kapongo_admins (email)
values ('kapongoenergcorp@gmail.com')
on conflict do nothing;

create or replace function public.kapongo_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.kapongo_admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

revoke all on function public.kapongo_is_admin() from public;
grant execute on function public.kapongo_is_admin() to authenticated;

create table if not exists public.kapongo_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  service text not null,
  project_name text not null,
  project_location text not null,
  project_description text not null,
  project_type text not null,
  commencement_date date,
  budget_range text,
  attachment_path text,
  full_name text not null,
  organization text not null,
  email text not null,
  phone text not null,
  contact_method text not null,
  consent boolean not null,
  created_at timestamptz not null default now(),
  constraint kapongo_inquiries_consent check (consent = true),
  constraint kapongo_inquiries_email check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
);

create table if not exists public.kapongo_messages (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  full_name text not null,
  organization text,
  email text not null,
  phone text not null,
  message text not null,
  consent boolean not null,
  created_at timestamptz not null default now(),
  constraint kapongo_messages_consent check (consent = true)
);

create table if not exists public.kapongo_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.kapongo_projects (
  slug text primary key,
  title text not null,
  location text not null,
  markers jsonb not null default '[]'::jsonb,
  scope text not null,
  main_contractor text,
  client text,
  completion text,
  completion_note text,
  tags text[] not null default '{}',
  summary text,
  photos text[] not null default '{}',
  published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.kapongo_team (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  portrait_url text,
  published boolean not null default true,
  sort_order integer not null default 0
);

alter table public.kapongo_inquiries enable row level security;
alter table public.kapongo_messages enable row level security;
alter table public.kapongo_settings enable row level security;
alter table public.kapongo_projects enable row level security;
alter table public.kapongo_team enable row level security;

create policy kapongo_inquiries_insert on public.kapongo_inquiries
  for insert to anon, authenticated with check (consent = true);
create policy kapongo_inquiries_admin on public.kapongo_inquiries
  for select to authenticated using (public.kapongo_is_admin());

create policy kapongo_messages_insert on public.kapongo_messages
  for insert to anon, authenticated with check (consent = true);
create policy kapongo_messages_admin on public.kapongo_messages
  for select to authenticated using (public.kapongo_is_admin());

create policy kapongo_settings_read on public.kapongo_settings
  for select to anon, authenticated using (true);
create policy kapongo_settings_admin on public.kapongo_settings
  for all to authenticated using (public.kapongo_is_admin()) with check (public.kapongo_is_admin());

create policy kapongo_projects_read on public.kapongo_projects
  for select to anon, authenticated using (published = true or public.kapongo_is_admin());
create policy kapongo_projects_admin on public.kapongo_projects
  for all to authenticated using (public.kapongo_is_admin()) with check (public.kapongo_is_admin());

create policy kapongo_team_read on public.kapongo_team
  for select to anon, authenticated using (published = true or public.kapongo_is_admin());
create policy kapongo_team_admin on public.kapongo_team
  for all to authenticated using (public.kapongo_is_admin()) with check (public.kapongo_is_admin());

insert into storage.buckets (id, name, public)
values ('kapongo-public', 'kapongo-public', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('kapongo-private', 'kapongo-private', false)
on conflict (id) do nothing;

create policy kapongo_public_read on storage.objects
  for select to anon, authenticated using (bucket_id = 'kapongo-public');
create policy kapongo_public_admin on storage.objects
  for all to authenticated
  using (bucket_id = 'kapongo-public' and public.kapongo_is_admin())
  with check (bucket_id = 'kapongo-public' and public.kapongo_is_admin());
create policy kapongo_private_admin on storage.objects
  for select to authenticated
  using (bucket_id = 'kapongo-private' and public.kapongo_is_admin());
