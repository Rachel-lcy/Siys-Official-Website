-- SIYS database setup for Supabase
-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- It creates the tables and the access rules (who can read and write what).

-- 0. COHORTS: each class has a code that the facilitator gives to students
create table public.cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null,              -- e.g. 'Winter 2027'
  class_code text not null unique, -- e.g. 'DREAM27', shared in class by the facilitator
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 1. PROFILES: one row per logged-in user, with their role
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  role text not null default 'student' check (role in ('student', 'staff')),
  cohort text,
  mentor text,
  created_at timestamptz not null default now()
);

-- Helper: is the current user staff?
create or replace function public.is_staff()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'staff');
$$;

-- 2. PROGRAM APPLICATIONS (from the /apply form)
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  age int not null check (age between 14 and 25),
  city text,
  program text not null,
  heard text,
  reason text not null,
  guardian_name text,
  guardian_email text,
  status text not null default 'new' check (status in ('new', 'reviewing', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  -- youth under 18 must give a guardian contact
  constraint guardian_for_minors check (age >= 18 or (guardian_name is not null and guardian_email is not null))
);

-- 3. VOLUNTEERS (from the /volunteer form)
create table public.volunteers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  role text not null,
  expertise text not null,
  availability text,
  status text not null default 'new' check (status in ('new', 'approved')),
  created_at timestamptz not null default now()
);

-- 4. EVENTS (managed by staff, shown on the site and to students)
create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date date not null,
  time text,
  location text,
  type text,
  created_at timestamptz not null default now()
);

-- 5. STUDENT PROGRESS: one row per student per unit
create table public.unit_progress (
  student_id uuid not null references public.profiles (id) on delete cascade,
  unit_id text not null,
  answers jsonb not null default '{}'::jsonb,
  done boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (student_id, unit_id)
);

-- 6. STUDENT JOURNAL
create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  text text not null,
  created_at timestamptz not null default now()
);

-- ACCESS RULES (Row Level Security)
alter table public.cohorts enable row level security;
alter table public.profiles enable row level security;
alter table public.applications enable row level security;
alter table public.volunteers enable row level security;
alter table public.events enable row level security;
alter table public.unit_progress enable row level security;
alter table public.journal_entries enable row level security;

-- Cohorts: only staff can see or manage class codes.
-- Students check a code through the function below, so the list of codes is never exposed.
create policy "staff manage cohorts" on public.cohorts for all using (public.is_staff()) with check (public.is_staff());

create or replace function public.check_class_code(code text)
returns uuid
language sql
security definer
set search_path = public
stable
as $$
  select id from public.cohorts where upper(class_code) = upper(trim(code)) and active limit 1;
$$;

-- Profiles: you can see your own; staff can see and manage everyone
create policy "read own profile" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "staff manage profiles" on public.profiles for all using (public.is_staff()) with check (public.is_staff());

-- Applications and volunteers: anyone can submit, only staff can read or update
create policy "public can apply" on public.applications for insert to anon, authenticated with check (status = 'new');
create policy "staff read applications" on public.applications for select using (public.is_staff());
create policy "staff update applications" on public.applications for update using (public.is_staff());

create policy "public can volunteer" on public.volunteers for insert to anon, authenticated with check (status = 'new');
create policy "staff read volunteers" on public.volunteers for select using (public.is_staff());
create policy "staff update volunteers" on public.volunteers for update using (public.is_staff());

-- Events: everyone can read, only staff can change
create policy "everyone reads events" on public.events for select using (true);
create policy "staff manage events" on public.events for all using (public.is_staff()) with check (public.is_staff());

-- Progress and journal: students see only their own; staff can read all
create policy "own progress" on public.unit_progress for all using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "staff read progress" on public.unit_progress for select using (public.is_staff());

create policy "own journal" on public.journal_entries for all using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "staff read journals" on public.journal_entries for select using (public.is_staff());
