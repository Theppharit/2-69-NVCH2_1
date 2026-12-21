ThinkOfYou – single-page postcard maker (Supabase)
==================================================
Files: index.html (all HTML/CSS/JS) · README.txt · assets/ (empty, for your own images)

1) OPEN
   VS Code → open this folder → install "Live Server" → right-click index.html → Open with Live Server.
   (Internet needed for Google Fonts and the Supabase library.)

2) SUPABASE SETUP (free project at https://supabase.com)
   a. SQL Editor → New query → paste the SQL below → Run.
   b. Project Settings → API: copy the Project URL and the PUBLISHABLE (anon) key.
      Paste them in index.html, near the top of the <script>, inside:
         const CFG = { url: "...", key: "..." };
      NEVER use the secret / service_role key in this file.
   c. Authentication → URL Configuration: Site URL = http://127.0.0.1:5500
      and add http://127.0.0.1:5500/** to Redirect URLs (needed for confirm-email and reset-password links).
   d. Authentication → Sign In / Providers → Email: "Confirm email" ON = must confirm by email before login.
   e. Test: Register → confirm email → Log in → Create → add photos → Save → My postcards.
      Register a second account to check it cannot see the first account's postcards or photos.

3) HOW IT WORKS
   - One page, views switch with the URL hash (#/create, #/saved, ...). Guests can try the editor;
     "Save Postcard" asks them to log in first (their work stays on screen).
   - Photos: JPG/PNG/WEBP, 5 MB each, up to 8. Drag a photo on the card to move it; use the sliders to resize/rotate.
   - Photos are stored in a PRIVATE Storage bucket (folder = your user id) and shown with signed links.
   - Unsaved photos are not kept if you refresh the page (text is kept as a draft).
   - Download PNG includes photos, frames and stickers.

4) SQL (run once)
-------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null, email text not null,
  created_at timestamptz not null default now());

create table if not exists public.postcards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text, sender_name text, receiver_name text, message text,
  background_color text, theme text,
  font text default 'Mali', font_size int default 100,
  stickers jsonb not null default '[]'::jsonb,
  photos jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create index if not exists postcards_user_idx on public.postcards (user_id, created_at desc);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, username, email)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'username',''), split_part(new.email,'@',1)), new.email);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.set_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists postcards_updated on public.postcards;
create trigger postcards_updated before update on public.postcards
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.postcards enable row level security;
create policy "profiles read own" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "profiles update own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "postcards read own" on public.postcards for select to authenticated using (auth.uid() = user_id);
create policy "postcards insert own" on public.postcards for insert to authenticated with check (auth.uid() = user_id);
create policy "postcards update own" on public.postcards for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "postcards delete own" on public.postcards for delete to authenticated using (auth.uid() = user_id);

-- Private photo bucket; each user may only use the folder named after their own user id
insert into storage.buckets (id, name, public) values ('postcard-photos', 'postcard-photos', false) on conflict (id) do nothing;
create policy "photos read own" on storage.objects for select to authenticated
  using (bucket_id = 'postcard-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "photos insert own" on storage.objects for insert to authenticated
  with check (bucket_id = 'postcard-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "photos delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'postcard-photos' and (storage.foldername(name))[1] = auth.uid()::text);
-------------------------------------------------------------
