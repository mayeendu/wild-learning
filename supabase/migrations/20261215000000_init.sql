-- Wild Learning: Phase 0 schema.

-- Vector search for textbook chunks (used from Phase 1).
create extension if not exists vector with schema extensions;

-- One profile per signed-in user.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text,
  role text check (role in ('teacher', 'student')),
  institution text check (char_length(institution) <= 120),
  preferred_language text not null default 'bn'
    check (preferred_language in ('bn', 'en')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can read and update only their own profile.
create policy "Read own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Create the profile when a user signs up (Google gives us their name).
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
