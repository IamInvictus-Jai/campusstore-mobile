-- CampusStore queries (A7). Run after seed.sql, one statement at a time.

-- 1a. All categories.
-- Expected: 6 rows.
select * from public.category order by id;

-- 1b. All products.
-- Expected: 25 rows.
select * from public.products order by id;

-- 2. Products in one category, chosen by its name.
-- Expected: Spiral Notebook, Gel Pen Pack, Highlighter Set, Sticky Notes, Exam Clipboard.
select p.name, p.quantity, p.price
from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Stationery';

-- 3. Products with "note" in the name, ignoring case.
-- Expected: Spiral Notebook, Sticky Notes.
select name, price from public.products where name ilike '%note%';

-- 4a. Products priced below 100, cheapest first.
-- Expected: Sticky Notes 60, Hand Sanitizer 75, Protein Bar 80, Spiral Notebook 90,
-- Instant Noodles 96, Lanyard 99.
select name, price from public.products where price < 100 order by price asc;

-- 4b. All products, cheapest first.
-- Expected: 25 rows, from Sticky Notes 60 to Wireless Earbuds 1499.
select name, price from public.products order by price asc;

-- 5. Each product with its category name.
-- Expected: 25 rows, each with a category.
select p.name as product, c.name as category
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

-- 6. Number of products in each category. The left join keeps a category with
-- no products, which would show 0.
-- Expected: Stationery 5; Campus Merch, Dorm & Living, Electronics, Health & Care,
-- Snacks & Beverages 4 each.
select c.name as category, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by product_count desc, c.name;

-- 7a. Replace the placeholder image of one product.
-- Expected: succeeds (the SQL Editor shows "Success. No rows returned"); only this row changes.
update public.products
set image = 'https://images.unsplash.com/photo-1743385779431-45d26d9775b1?auto=format&fit=crop&w=400&q=60'
where name = 'Exam Clipboard';

-- 7b. Check the updated row.
-- Expected: 1 row, Exam Clipboard with the Unsplash image URL.
select name, image from public.products where name = 'Exam Clipboard';
