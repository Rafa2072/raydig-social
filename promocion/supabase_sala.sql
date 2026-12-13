-- Rafamatico Sala Real (Supabase) — pegar en SQL Editor y RUN
create table if not exists public.profiles (
  id uuid primary key,
  username text unique not null,
  display_name text default '',
  country text default '',
  color text default 'w',
  last_seen timestamptz default now()
);
create table if not exists public.sala_messages (
  id bigint generated always as identity primary key,
  room text not null default 'sala',
  sender uuid not null,
  sender_name text not null,
  country text default '',
  color text default 'w',
  body text not null check (char_length(body) between 1 and 160),
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
alter table public.sala_messages enable row level security;
drop policy if exists "profiles lectura" on public.profiles;
create policy "profiles lectura" on public.profiles for select using (true);
drop policy if exists "profiles propia" on public.profiles;
create policy "profiles propia" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "mensajes lectura" on public.sala_messages;
drop policy if exists "mensajes insertar" on public.sala_messages;
create policy "mensajes lectura" on public.sala_messages for select using (true);
create policy "mensajes insertar" on public.sala_messages for insert with check (auth.uid() = sender);
