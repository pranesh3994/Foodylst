-- Create a table for weekly meal plans
create table public.weekly_plans (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  day_of_week text not null, -- 'Monday', 'Tuesday', etc.
  meal_type text not null, -- 'Breakfast', 'Lunch', 'Dinner', 'Snack'
  recipe_id uuid references public.recipes(id) on delete cascade,
  recipe_title text, -- Cache title for quicker display
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, day_of_week, meal_type) -- One recipe per slot per user (simplification)
);

-- Turn on Row Level Security
alter table public.weekly_plans enable row level security;

-- Create policies
create policy "Users can view their own plans."
  on weekly_plans for select
  using ( auth.uid() = user_id );

create policy "Users can insert/update their own plans."
  on weekly_plans for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own plans."
  on weekly_plans for update
  using ( auth.uid() = user_id );

create policy "Users can delete their own plans."
  on weekly_plans for delete
  using ( auth.uid() = user_id );
