-- CampusStore Data API permissions (A8): the catalogue is read-only for client roles.
-- Run once, after the queries in permissions_checks.sql show no existing policies.
-- RLS is already enabled on both tables by schema.sql.

grant usage on schema public to anon, authenticated;

-- Remove any default privileges first, then give back only SELECT.
revoke all on public.category, public.products from anon, authenticated;
grant select on public.category, public.products to anon, authenticated;

-- Every catalogue row is public, so the condition is simply true.
create policy "Public can read categories"
  on public.category
  for select
  to anon, authenticated
  using (true);

create policy "Public can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);
