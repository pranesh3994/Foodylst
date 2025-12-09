-- Create Recipes Table
create table public.recipes (
  id uuid default gen_random_uuid() primary key,
  created_by uuid references auth.users(id) on delete cascade not null,
  title text not null,
  ingredients jsonb default '[]'::jsonb,
  steps jsonb default '[]'::jsonb,
  prep_time integer,
  cook_time integer,
  servings integer,
  cuisine_tags text[],
  diet_tags text[],
  course_tag text,
  calories integer,
  image_url text,
  original_url text,
  visibility text default 'private' check (visibility in ('private', 'public')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Saved Recipes Table (for linking users to recipes)
create table public.saved_recipes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  recipe_id uuid references public.recipes(id) on delete cascade not null,
  saved_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, recipe_id)
);

-- Enable RLS
alter table public.recipes enable row level security;
alter table public.saved_recipes enable row level security;

-- Policies for Recipes
create policy "Users can view public recipes" on public.recipes
  for select using (visibility = 'public');

create policy "Users can view their own recipes" on public.recipes
  for select using (auth.uid() = created_by);

create policy "Users can insert their own recipes" on public.recipes
  for insert with check (auth.uid() = created_by);

create policy "Users can update their own recipes" on public.recipes
  for update using (auth.uid() = created_by);

create policy "Users can delete their own recipes" on public.recipes
  for delete using (auth.uid() = created_by);

-- Policies for Saved Recipes
create policy "Users can view their saved recipes" on public.saved_recipes
  for select using (auth.uid() = user_id);

create policy "Users can save recipes" on public.saved_recipes
  for insert with check (auth.uid() = user_id);

create policy "Users can unsave recipes" on public.saved_recipes
  for delete using (auth.uid() = user_id);
