-- CampusStore seed data (A7). Run after schema.sql.
-- Safe to run again: rows that already exist are skipped.

insert into public.category (name, image) values
  ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=400&q=60'),
  ('Electronics', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=60'),
  ('Dorm & Living', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=60'),
  ('Snacks & Beverages', 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=400&q=60'),
  ('Campus Merch', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=60'),
  ('Health & Care', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=60')
on conflict (name) do nothing;

-- category_id comes from joining on the category name, so no id is typed by hand.
insert into public.products (name, image, quantity, price, category_id)
select v.name, v.image, v.quantity, v.price, c.id
from (values
  -- Stationery
  ('Spiral Notebook', 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=400&q=60', '200 pages', 90, 'Stationery'),
  ('Gel Pen Pack', 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=400&q=60', 'Pack of 10', 120, 'Stationery'),
  ('Highlighter Set', 'https://images.unsplash.com/photo-1567855354833-ac2c4f967b0c?auto=format&fit=crop&w=400&q=60', 'Set of 5', 150, 'Stationery'),
  ('Sticky Notes', 'https://images.unsplash.com/photo-1759868937753-34859b641bc1?auto=format&fit=crop&w=400&q=60', '4 x 100 sheets', 60, 'Stationery'),
  -- temporary placeholder image, replaced by query 7a
  ('Exam Clipboard', 'https://placehold.co/400x400.png?text=Exam+Clipboard', 'A4 size', 140, 'Stationery'),
  -- Electronics
  ('USB-C Cable', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=60', '1 m', 249, 'Electronics'),
  ('10000mAh Power Bank', 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=400&q=60', '1 unit', 1199, 'Electronics'),
  ('Wireless Earbuds', 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=60', '1 pair', 1499, 'Electronics'),
  ('Laptop Sleeve', 'https://images.unsplash.com/photo-1763034179057-acad3a072568?auto=format&fit=crop&w=400&q=60', 'Fits 14 inch', 599, 'Electronics'),
  -- Dorm & Living
  ('LED Desk Lamp', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=60', '1 unit', 799, 'Dorm & Living'),
  ('Ceramic Mug', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=400&q=60', '350 ml', 199, 'Dorm & Living'),
  ('Laundry Bag', 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=400&q=60', '60 L', 299, 'Dorm & Living'),
  ('Cotton Bedsheet Set', 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=60', '1 sheet + 1 pillow cover', 699, 'Dorm & Living'),
  -- Snacks & Beverages
  ('Instant Noodles', 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=400&q=60', 'Pack of 6', 96, 'Snacks & Beverages'),
  ('Coffee Sachets', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=400&q=60', 'Pack of 20', 180, 'Snacks & Beverages'),
  ('Protein Bar', 'https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=400&q=60', '60 g', 80, 'Snacks & Beverages'),
  ('Trail Mix', 'https://images.unsplash.com/photo-1767877609689-beff32b9c0ac?auto=format&fit=crop&w=400&q=60', '200 g', 220, 'Snacks & Beverages'),
  -- Campus Merch
  ('Logo Hoodie', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=60', '1 unit', 1299, 'Campus Merch'),
  ('Graphic Tee', 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=60', '1 unit', 499, 'Campus Merch'),
  ('Canvas Tote', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=60', '1 unit', 349, 'Campus Merch'),
  ('Lanyard', 'https://images.unsplash.com/photo-1783120947325-56ae2d32b98e?auto=format&fit=crop&w=400&q=60', '1 unit', 99, 'Campus Merch'),
  -- Health & Care
  ('Steel Water Bottle', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=60', '750 ml', 449, 'Health & Care'),
  ('Hand Sanitizer', 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=400&q=60', '200 ml', 75, 'Health & Care'),
  ('Mini First-Aid Kit', 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=400&q=60', '30 pieces', 349, 'Health & Care'),
  ('Lip Balm', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=60', '4.5 g', 110, 'Health & Care')
) as v(name, image, quantity, price, category_name)
join public.category c on c.name = v.category_name
where not exists (
  select 1 from public.products p where p.name = v.name
);
