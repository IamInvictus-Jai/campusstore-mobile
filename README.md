# CampusStore

A campus-essentials browsing app built with Expo (SDK 58), React Native, TypeScript and Expo Router.
Students browse six categories and their products. It is for browsing only: there is no cart or
checkout, and all data comes from local arrays.

## Features

- Home with a header, a controlled search box (clear button and "Searching for: …" preview; it does
  not filter yet) and a two-column grid of category cards
- One dynamic category screen with a two-column `FlatList`, a title and item count, and separate
  "empty" and "not found" views
- Reusable `CategoryCard` and `ProductCard` components
- ADD shows a "Cart coming soon" alert titled with the product name; nothing is counted or stored
- Explore tab with store hours, locations and how browsing works
- Photos load from [Unsplash](https://unsplash.com); if one is slow or fails, the card shows an
  initial letter in its place

## Navigation flow

```text
Root Stack
├── (tabs)                header hidden
│   ├── Home      /
│   └── Explore   /explore
└── category/[id]         header with Back

Home ── tap a category card ──▶ /category/[id] ── known id, has products ─▶ product grid
  ▲                                    │        ├─ known id, no products ─▶ empty message
  └──────────────── Back ──────────────┘        └─ unknown id ────────────▶ Category not found
```

- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- The category screen reads `id` with `useLocalSearchParams`, finds the category with
  `categories.find` and gets its products with `products.filter`.
- The root layout's `anchor` setting keeps Home under a directly opened category, so Back still works.

## The product list

| `FlatList` prop | Used for |
| --- | --- |
| `data` | the products of this category |
| `renderItem` | draws one `ProductCard` for each `item` |
| `keyExtractor` | returns `item.id` as the stable key |
| `numColumns={2}` | two cards per row |
| `columnWrapperStyle` | spacing between the two cards in a row |
| `contentContainerStyle` | padding and the gap between rows |
| `ListHeaderComponent` | category name and item count |
| `ListEmptyComponent` | message for a real category with no products |

## Folder tree

```text
src/
  app/
    _layout.tsx           root Stack
    (tabs)/
      _layout.tsx         tab navigator
      index.tsx           Home
      explore.tsx         Explore
    category/
      [id].tsx            category screen
  components/
    CategoryCard.tsx
    ProductCard.tsx
    app-tabs.tsx          tab bar (phone)
    app-tabs.web.tsx      tab bar (web)
    animated-icon*        splash animation from the Expo starter
    external-link.tsx     used by the web tab bar
    themed-text.tsx       used by the web tab bar
    themed-view.tsx       used by the web tab bar
  data/
    categories.ts         Category type and 6 categories
    products.ts           Product type and 24 products
  constants/theme.ts      starter colours and spacing
  hooks/                  starter theme hooks
  global.css              starter web fonts
assets/                   icons and images
docs/screenshots/         images used below
```

## TypeScript models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string; // matches a Category.id
  name: string;
  price: number; // INR, the ₹ symbol is added by the UI
  quantity: string; // pack size, such as "Pack of 10"
  image: string;
};
```

## Database (A6)

The catalogue schema for Supabase (PostgreSQL) is in [`database/schema.sql`](database/schema.sql).
The app does not connect to it yet: it still reads the local arrays in `src/data/`.

### Tables

`public.category`

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `bigint` | primary key, generated identity |
| `name` | `text` | required, unique |
| `image` | `text` | required, image URL |
| `created_at` | `timestamptz` | required, defaults to `now()` |

`public.products`

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `bigint` | primary key, generated identity |
| `name` | `text` | required |
| `image` | `text` | required, image URL |
| `quantity` | `text` | required, pack size |
| `price` | `numeric(10,2)` | required, `>= 0` |
| `category_id` | `bigint` | required, references `category.id` |
| `created_at` | `timestamptz` | required, defaults to `now()` |

### Relationship

One category has many products, and each product belongs to exactly one category:
`products.category_id` → `category.id`. Deleting a category that still has products is rejected
(`on delete restrict`), so no product is ever left without a category.

`price` is `numeric` because money needs exact decimals (floating-point types can round wrongly), and
it can be compared and sorted as a number. `quantity` is `text` because it is a pack-size label such as
"Pack of 10" or "500 ml", not a number to calculate with.

### Row Level Security

RLS is enabled on both tables and there are no policies yet, so the client roles cannot read or write
any rows at this milestone.

### Running the SQL

1. In your own Supabase project, open the SQL Editor, paste `database/schema.sql` and run it **once**
   on the fresh project. It does not drop or replace existing tables.
2. Then run [`database/schema_checks.sql`](database/schema_checks.sql) **one statement at a time**.
   The comment above each statement gives the expected result; some are meant to fail. The cleanup
   statements remove the test rows and both counts end at 0.

### Evidence

Screenshots from the Supabase dashboard, in `docs/evidence/a6/`:

| What it shows | Screenshot |
| --- | --- |
| `schema.sql` in the SQL Editor | [1-create-tables.png](docs/evidence/a6/1-create-tables.png) |
| `category` table and its columns | [2-category-table.png](docs/evidence/a6/2-category-table.png) |
| `products` table and its columns | [2-products-table.png](docs/evidence/a6/2-products-table.png) |
| RLS enabled on both tables | [3-rls-verify.png](docs/evidence/a6/3-rls-verify.png) |
| Negative price rejected by the check constraint | [negative-price-error.png](docs/evidence/a6/negative-price-error.png) |
| Invalid `category_id` rejected by the foreign key | [invalid-category-reference-error.png](docs/evidence/a6/invalid-category-reference-error.png) |

## Seed data and queries (A7)

[`database/seed.sql`](database/seed.sql) fills the tables with the CampusStore catalogue and
[`database/queries.sql`](database/queries.sql) holds the query exercises. The app does not connect to
the database yet: it still reads the local arrays, which have 24 products.

### What is seeded

6 categories and 25 products. Stationery has 5 products (the odd-count category) and the other five
categories have 4. The 25th product, Exam Clipboard, exists only in the database; it is seeded with a
temporary placeholder image that query 7a replaces. `seed.sql` followed by query 7a reproduces the
live data.

Category ids are generated by the database, so the seed never types them: each product row names its
category, and the insert joins on `category.name` to get `category_id`.

The seed is safe to run twice. Categories use `on conflict (name) do nothing`, and a product is only
inserted `where not exists` a product with the same name.

### Running the SQL

1. In the Table Editor, insert the `Stationery` category by hand, using its name and image URL from
   `seed.sql`.
2. Run `database/seed.sql` in the SQL Editor. It adds the other rows and skips Stationery.
   Running it a second time changes nothing: the counts stay at 6 and 25.
3. Run `database/queries.sql` **one statement at a time**.

### Queries

| # | Question | Expected result |
| --- | --- | --- |
| 1a | All categories | 6 rows |
| 1b | All products | 25 rows |
| 2 | Products in Stationery | Spiral Notebook, Gel Pen Pack, Highlighter Set, Sticky Notes, Exam Clipboard |
| 3 | Name contains "note" (`ilike`) | Spiral Notebook, Sticky Notes |
| 4a | Price below 100, ascending | Sticky Notes 60, Hand Sanitizer 75, Protein Bar 80, Spiral Notebook 90, Instant Noodles 96, Lanyard 99 |
| 4b | All products by ascending price | starts at Sticky Notes 60, ends at Wireless Earbuds 1499 |
| 5 | Products with their category names (`join`) | 25 rows |
| 6 | Product count per category (`left join`, `group by`) | Stationery 5; the other five 4 each |
| 7a | Update the Exam Clipboard image | succeeds; only that row changes |
| 7b | Check that row | the new image URL |

### Evidence

Screenshots from the Supabase dashboard, in `docs/evidence/a7/`:

| What it shows | Screenshot |
| --- | --- |
| `Stationery` inserted by hand in the Table Editor | [1-stationery-category.png](docs/evidence/a7/1-stationery-category.png) |
| `category` after the seed: 6 rows, Stationery not duplicated | [2-seeded-categories.png](docs/evidence/a7/2-seeded-categories.png) |
| `products` after the seed: 25 rows | [3-seeded-products.png](docs/evidence/a7/3-seeded-products.png) |
| Query 5: products joined to category names | [4-products-join.png](docs/evidence/a7/4-products-join.png) |
| Query 6: product count per category | [5-category-counts.png](docs/evidence/a7/5-category-counts.png) |
| Query 7a: the targeted image update | [6-clipboard-image-update.png](docs/evidence/a7/6-clipboard-image-update.png) |
| Query 7b: the updated row | [7-clipboard-image-check.png](docs/evidence/a7/7-clipboard-image-check.png) |

The category ids in the screenshots are 16 and 18 to 22, not 1 to 6. Identity values are not reused
after deleted rows or skipped inserts, which is why the seed looks ids up by name instead of assuming
them.

## Install and run

Needs Node.js and npm.

```bash
npm install
```

```bash
npx expo start
```

Then scan the QR code with Expo Go (SDK 58) on a phone, or press `w` to open it in a browser.

## Checks

```bash
npx tsc --noEmit
```

```bash
npx expo lint
```

On a fresh clone, run `npx expo start` once before the typecheck; it generates `expo-env.d.ts`.

## Test scenarios

| Scenario | Steps | Expected |
| --- | --- | --- |
| Valid category | Tap any card on Home | Its name, "4 items" and only its four products, two per row; Back returns to Home |
| Empty category | In `src/app/category/[id].tsx`, temporarily set `const categoryProducts: Product[] = [];` and open a category | Name, "0 items" and "No products in this category yet". Undo the change afterwards |
| Invalid id | In the web build, open `http://localhost:8081/category/999` | "Category not found", with no list; Back returns to Home |
| Search preview | Type in the Home search box, then tap ✕ | ✕ and "Searching for: …" appear, all six cards stay; ✕ clears both |
| ADD alert | On a phone, tap ADD on a product | An alert with that product's name and "Cart coming soon" (alerts do nothing in the web build) |

Every shipped category has products, so the empty view is only reachable with the temporary change.

## Screenshots

Taken from the web build at phone width (375 px). The empty view was captured with the temporary
change described above.

| Home | Search preview | Category |
| --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Search preview](docs/screenshots/home-search.png) | ![Category](docs/screenshots/category.png) |

| Empty category | Invalid id | Explore |
| --- | --- | --- |
| ![Empty category](docs/screenshots/category-empty.png) | ![Category not found](docs/screenshots/category-not-found.png) | ![Explore](docs/screenshots/explore.png) |

## Milestones

| Tag | Added |
| --- | --- |
| `assignment-1` | Static Home screen |
| `assignment-2` | Controlled search and category grid |
| `assignment-3` | Stack, tabs and the dynamic category screen |
| `assignment-4` | Product data, `ProductCard` and filtering |
| `assignment-5` | `FlatList` catalogue, empty and invalid states, Explore content |
