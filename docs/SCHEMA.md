# 🗄️ SCHEMA.md
> Supabase PostgreSQL Schema — Morpheus Dream Analysis

Run all blocks in the **Supabase SQL Editor** (`supabase.com → Project → SQL Editor`).

---

## 1. Enable UUID extension

```sql
create extension if not exists "pgcrypto";
```

---

## 2. `profiles` table (optional — only needed if you add Auth)

```sql
create table public.profiles (
  id          uuid references auth.users on delete cascade primary key,
  username    text unique,
  avatar_url  text,
  created_at  timestamptz default now()
);

-- Auto-create profile on sign-up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

---

## 3. `sessions` table

Groups multiple dream messages into one conversation session.

```sql
create table public.sessions (
  id          uuid default gen_random_uuid() primary key,
  user_id     uuid references public.profiles(id) on delete cascade,
  title       text,                          -- auto-generated from first dream
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Auto-update updated_at
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger sessions_updated_at
  before update on public.sessions
  for each row execute procedure public.touch_updated_at();
```

---

## 4. `dreams` table  ← core table

```sql
create table public.dreams (
  id             uuid default gen_random_uuid() primary key,
  user_id        uuid references public.profiles(id) on delete cascade,
  session_id     uuid references public.sessions(id) on delete cascade,

  -- Content
  dream_text     text not null,              -- raw user input
  analysis_text  text,                       -- LLM Jungian analysis
  archetypes     text[] default '{}',        -- e.g. ['Shadow', 'Anima']
  symbols        text[] default '{}',        -- e.g. ['Water', 'Forest']
  mood           text,                       -- e.g. 'anxious', 'peaceful'

  -- Meta
  dream_date     date default current_date,  -- date the dream occurred (user-set)
  is_recurring   boolean default false,
  tags           text[] default '{}',        -- user-defined tags

  created_at     timestamptz default now()
);

-- Index for fast user history lookups
create index dreams_user_id_idx        on public.dreams(user_id);
create index dreams_session_id_idx     on public.dreams(session_id);
create index dreams_created_at_idx     on public.dreams(created_at desc);
create index dreams_archetypes_idx     on public.dreams using gin(archetypes);
```

---

## 5. `messages` table

Stores the full back-and-forth conversation (for multi-turn context).

```sql
create table public.messages (
  id          uuid default gen_random_uuid() primary key,
  session_id  uuid references public.sessions(id) on delete cascade not null,
  role        text not null check (role in ('user', 'assistant')),
  content     text not null,
  created_at  timestamptz default now()
);

create index messages_session_id_idx on public.messages(session_id, created_at);
```

---

## 6. Row Level Security (RLS)

Enable RLS so users can only see their own data.

```sql
-- Enable RLS
alter table public.profiles  enable row level security;
alter table public.sessions  enable row level security;
alter table public.dreams    enable row level security;
alter table public.messages  enable row level security;

-- Profiles: own row only
create policy "profiles_own" on public.profiles
  for all using (auth.uid() = id);

-- Sessions: own rows only
create policy "sessions_own" on public.sessions
  for all using (auth.uid() = user_id);

-- Dreams: own rows only
create policy "dreams_own" on public.dreams
  for all using (auth.uid() = user_id);

-- Messages: own session messages only
create policy "messages_own" on public.messages
  for all using (
    session_id in (
      select id from public.sessions where user_id = auth.uid()
    )
  );
```

> **Note for v1 (no auth):** Skip RLS and `user_id` columns. Use a `session_id` stored in `localStorage` to associate dreams. Upgrade to full auth in v2.

---

## 7. Helper Views

```sql
-- Sessions with their latest dream and count
create view public.session_summaries as
select
  s.id,
  s.user_id,
  s.title,
  s.created_at,
  s.updated_at,
  count(d.id)          as dream_count,
  max(d.created_at)    as last_dream_at,
  (array_agg(d.archetypes order by d.created_at desc))[1] as latest_archetypes
from public.sessions s
left join public.dreams d on d.session_id = s.id
group by s.id;
```

---

## 8. Sample Seed Data (dev only)

```sql
-- Only run in dev Supabase project
insert into public.sessions (id, title)
values
  ('11111111-0000-0000-0000-000000000001', 'The Forest Chase'),
  ('11111111-0000-0000-0000-000000000002', 'Ocean Threshold');

insert into public.dreams (session_id, dream_text, analysis_text, archetypes, mood)
values
  (
    '11111111-0000-0000-0000-000000000001',
    'I was running through a dark forest, something was behind me...',
    'This dream reflects the classic encounter with the Shadow archetype...',
    '{"Shadow","The Pursuer","Dark Forest"}',
    'anxious'
  );
```

---

## Schema Diagram

```
auth.users
    │
    ▼
profiles ──────────┐
    │               │
    ▼               ▼
sessions ──────► dreams
    │
    ▼
messages
```
