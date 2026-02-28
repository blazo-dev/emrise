-- ============================================================
-- Emrise — Initial Schema
-- ============================================================

-- Extension for UUID generation
create extension if not exists "pgcrypto";

-- ============================================================
-- users
-- Extends Supabase Auth users with profile and progress data.
-- ============================================================
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  streak integer not null default 0,
  last_activity_date date,
  cards_reviewed integer not null default 0,
  words_learned integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;

create policy "Users can view their own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.users for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.users for insert
  with check (auth.uid() = id);

-- ============================================================
-- words
-- The word bank: 1000 most common English words.
-- ============================================================
create table public.words (
  id serial primary key,
  word text not null,
  translation text not null,           -- Spanish translation
  phonetic text not null,              -- Phonetic pronunciation in Spanish. e.g. "kat"
  example_sentence text not null,      -- Example sentence in English
  frequency_order integer not null unique  -- 1 = most common
);

alter table public.words enable row level security;

create policy "Words are readable by authenticated users"
  on public.words for select
  using (auth.role() = 'authenticated');

-- ============================================================
-- user_words
-- Tracks which words each user has unlocked and/or learned.
-- ============================================================
create table public.user_words (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  word_id integer not null references public.words(id) on delete cascade,
  unlocked boolean not null default false,
  learned boolean not null default false,
  unlocked_at timestamptz,
  learned_at timestamptz,
  unique (user_id, word_id)
);

alter table public.user_words enable row level security;

create policy "Users can manage their own word progress"
  on public.user_words for all
  using (auth.uid() = user_id);

-- ============================================================
-- weekly_words
-- Words assigned to a user for a specific week.
-- ============================================================
create table public.weekly_words (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  word_id integer not null references public.words(id) on delete cascade,
  week_start date not null,            -- Monday of the assigned week
  sentences_written integer not null default 0,  -- 0 to 3
  completed boolean not null default false,
  unique (user_id, word_id, week_start)
);

alter table public.weekly_words enable row level security;

create policy "Users can manage their own weekly words"
  on public.weekly_words for all
  using (auth.uid() = user_id);

-- ============================================================
-- sentences
-- Sentences written by the user for weekly words.
-- ============================================================
create table public.sentences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  word_id integer not null references public.words(id) on delete cascade,
  week_start date not null,            -- Week the sentence was written in
  content text not null,               -- The sentence written by the user
  is_correct boolean,                  -- Result from Hugging Face grammar check
  correction text,                     -- Corrected sentence (if any), shown in Spanish context
  created_at timestamptz not null default now()
);

alter table public.sentences enable row level security;

create policy "Users can manage their own sentences"
  on public.sentences for all
  using (auth.uid() = user_id);
