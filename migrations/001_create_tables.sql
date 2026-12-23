-- 001_create_tables.sql
-- Books and films tables for the tracker.
-- Rules: everyone can READ; only the logged-in owner can add, change or delete.
-- Run this once in the Supabase SQL Editor of the dev project (and later of the prod project).

-- ---------------------------------------------------------------------------
-- Table: books
-- ---------------------------------------------------------------------------
create table public.books (
  id          uuid primary key default gen_random_uuid(),
  -- Filled in automatically with the id of the logged-in user who creates the row.
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null check (length(trim(title)) > 0),
  author      text,
  status      text not null default 'planned'
              check (status in ('planned', 'in_progress', 'done')),
  -- Stars: 1 to 3, or empty.
  rating      smallint check (rating between 1 and 3),
  finished_on date,
  notes       text,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Table: films (same columns, but "director" instead of "author")
-- ---------------------------------------------------------------------------
create table public.films (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null check (length(trim(title)) > 0),
  director    text,
  status      text not null default 'planned'
              check (status in ('planned', 'in_progress', 'done')),
  rating      smallint check (rating between 1 and 3),
  finished_on date,
  notes       text,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Security: row-level security (RLS) switched on.
-- With RLS on and no policy, nobody can do anything. The policies below open
-- exactly what we want and nothing more.
-- ---------------------------------------------------------------------------
alter table public.books enable row level security;
alter table public.films enable row level security;

-- Everyone (logged in or not) can read.
create policy "Anyone can read books"
  on public.books for select
  to anon, authenticated
  using (true);

create policy "Anyone can read films"
  on public.films for select
  to anon, authenticated
  using (true);

-- Only a logged-in user can write, and only rows that belong to them.
create policy "Owner can insert books"
  on public.books for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Owner can update books"
  on public.books for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Owner can delete books"
  on public.books for delete
  to authenticated
  using (auth.uid() = user_id);

create policy "Owner can insert films"
  on public.films for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Owner can update films"
  on public.films for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Owner can delete films"
  on public.films for delete
  to authenticated
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Permissions for the API. Harmless if Supabase already grants them by default.
-- Visitors (anon) may only read. Logged-in users may also write; RLS above
-- still restricts which rows.
-- ---------------------------------------------------------------------------
grant select on public.books to anon, authenticated;
grant select on public.films to anon, authenticated;
grant insert, update, delete on public.books to authenticated;
grant insert, update, delete on public.films to authenticated;
