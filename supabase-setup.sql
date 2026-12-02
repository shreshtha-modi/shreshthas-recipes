-- Shreshtha's Favourite Recipes: run this once in Supabase → SQL Editor → New query → Run.
-- Visitors can ADD recipes and photos. Only recipes you mark "approved" are shown on the site.
-- Nobody can edit or delete through the website; you do that in the Table Editor.

create table if not exists public.recipes (
  id           text primary key check (id ~ '^sb-[a-z0-9]{4,40}$'),
  created_at   timestamptz not null default now(),
  approved     boolean not null default false,
  title        text not null check (char_length(title) between 1 and 120),
  section      text not null check (section in ('breakfast','mains','rice','soups','snacks','condiments','desserts','drinks')),
  diet         text not null check (diet in ('veg','egg','nonveg')),
  serves       int  check (serves between 1 and 40),
  ingredients  text check (char_length(ingredients) <= 6000),
  method       text check (char_length(method) <= 12000),
  kcal int check (kcal between 0 and 5000),
  protein int check (protein between 0 and 500),
  carbs int check (carbs between 0 and 1000),
  fat int check (fat between 0 and 500),
  photo_path   text check (photo_path ~ '^sb-[a-z0-9]{4,40}\.jpg$'),
  added_by     text check (char_length(added_by) <= 60)
);

alter table public.recipes enable row level security;

drop policy if exists "Approved recipes are public" on public.recipes;
create policy "Approved recipes are public" on public.recipes
  for select to anon, authenticated using (approved = true);

drop policy if exists "Anyone can submit a recipe" on public.recipes;
create policy "Anyone can submit a recipe" on public.recipes
  for insert to anon, authenticated with check (approved = false);

grant select, insert on public.recipes to anon, authenticated;

-- Photo storage (public to view, anyone can upload a new photo up to 3 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('recipe-photos', 'recipe-photos', true, 3145728, array['image/jpeg'])
on conflict (id) do nothing;

drop policy if exists "Anyone can upload a recipe photo" on storage.objects;
create policy "Anyone can upload a recipe photo" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'recipe-photos');
