-- Constraint checks for schema.sql (A6).
-- Run ONE statement at a time in the SQL Editor (select it, then Run).
-- Several statements are meant to fail; the error is the expected result.

-- 1. Expected: succeeds and returns a generated id.
insert into public.category (name, image)
values ('ZZ Test Category', 'https://example.com/test.png')
returning id;

-- 2. Expected: ERROR, not-null violation on "name".
insert into public.category (name, image)
values (null, 'https://example.com/test.png');

-- 3. Expected: ERROR, check constraint violation on "price".
insert into public.products (name, image, quantity, price, category_id)
values (
  'ZZ Test Product', 'https://example.com/test.png', '1 piece', -1,
  (select id from public.category where name = 'ZZ Test Category')
);

-- 4. Expected: ERROR, foreign key violation (no category has id -1).
insert into public.products (name, image, quantity, price, category_id)
values ('ZZ Test Product', 'https://example.com/test.png', '1 piece', 10, -1);

-- 5. Expected: succeeds and returns the new product.
insert into public.products (name, image, quantity, price, category_id)
values (
  'ZZ Test Product', 'https://example.com/test.png', '1 piece', 10,
  (select id from public.category where name = 'ZZ Test Category')
)
returning id, name, price, category_id;

-- 6. Expected: ERROR, foreign key violation (a product still references this category).
delete from public.category where name = 'ZZ Test Category';

-- 7a. Cleanup. Expected: succeeds, removes the test product.
delete from public.products where name = 'ZZ Test Product';

-- 7b. Cleanup. Expected: succeeds now that no product references the category.
delete from public.category where name = 'ZZ Test Category';

-- 8a. Expected: 0.
select count(*) from public.products;

-- 8b. Expected: 0.
select count(*) from public.category;
