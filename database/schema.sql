-- CampusStore schema (A6). Run once on a fresh Supabase project.

-- One category has many products, so it is created first.
create table public.category (
  id bigint generated always as identity primary key,
  name text not null unique,
  image text not null,
  created_at timestamptz not null default now()
);

create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  image text not null,
  quantity text not null, -- pack size, such as "Pack of 10"
  price numeric(10,2) not null check (price >= 0),
  -- restrict: a category that still has products cannot be deleted
  category_id bigint not null references public.category (id) on delete restrict,
  created_at timestamptz not null default now()
);

-- RLS on with no policies: client roles can access no rows yet.
alter table public.category enable row level security;
alter table public.products enable row level security;
