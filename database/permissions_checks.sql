-- Read-only checks for permissions.sql (A8).
-- Run one statement at a time, before and after permissions.sql.

-- 1. Is RLS enabled?
-- Before: rowsecurity is true for both tables.
-- After:  the same.
select tablename, rowsecurity
from pg_tables
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename;

-- 2. Which policies exist?
-- Before: no rows.
-- After:  one SELECT policy per table, for anon and authenticated.
select tablename, policyname, cmd, roles, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename, policyname;

-- 3. Which table privileges do the client roles hold?
-- Before: depends on the project's default grants (many privileges, or none).
-- After:  4 rows, all SELECT (each role on each table).
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
order by grantee, table_name, privilege_type;

-- 4. What can each role actually do?
-- Before: depends on the project's default grants.
-- After:  can_select true; can_insert, can_update and can_delete false (4 rows).
select
  r.role_name,
  t.table_name,
  has_table_privilege(r.role_name, t.table_name, 'select') as can_select,
  has_table_privilege(r.role_name, t.table_name, 'insert') as can_insert,
  has_table_privilege(r.role_name, t.table_name, 'update') as can_update,
  has_table_privilege(r.role_name, t.table_name, 'delete') as can_delete
from (values ('anon'), ('authenticated')) as r (role_name)
cross join (values ('public.category'), ('public.products')) as t (table_name)
order by r.role_name, t.table_name;
