# CampusStore

A campus-essentials browsing app built with Expo (SDK 58), React Native, TypeScript and Expo Router.
Students browse six categories and their products. It is for browsing only: there is no cart or
checkout. The whole catalogue is read live from Supabase, and the app cannot change it.

## Features

- Home with a header, a controlled search box (clear button and "Searching for: …" preview; it does
  not filter yet) and a two-column grid of category cards loaded from Supabase
- One dynamic category screen that loads its category and products from Supabase into a two-column
  `FlatList` with a title and item count
- Separate views for loading, not connected, request error, category not found and empty category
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

Home ── tap a category card ──▶ /category/[id] ── category with products ─▶ product grid
  ▲                                    │        ├─ category, no products ─▶ empty message
  └──────────────── Back ──────────────┘        └─ no such category ──────▶ Category not found
```

- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- The category screen reads `id` with `useLocalSearchParams` and asks Supabase for that category and
  its products (see [Live products](#live-products-a10)).
- The root layout's `anchor` setting keeps Home under a directly opened category, so Back still works.

## The product list

| `FlatList` prop | Used for |
| --- | --- |
| `data` | the products of this category, plus one layout cell when the count is odd |
| `renderItem` | draws a `ProductCard` for a product and an empty view for the layout cell |
| `keyExtractor` | returns `item.id` as the stable key (the layout cell's id is `spacer`) |
| `numColumns={2}` | two cards per row |
| `columnWrapperStyle` | spacing between the two cards in a row |
| `contentContainerStyle` | padding and the gap between rows |
| `ListHeaderComponent` | category name and item count |
| `ListEmptyComponent` | message for a real category with no products |

## Architecture

```text
Home (/)                      Category (/category/[id])
  │                               │
  └────────── utils/supabase.ts (one client, or null) ──────────┐
                                                                │
                      Supabase Data API (publishable key, read-only)
                                                                │
                 public.category  1 ──── many  public.products
```

| Screen | Fetches | When | State it holds |
| --- | --- | --- | --- |
| Home | all categories | once, when Home mounts | `searchQuery`, `categories`, `loading`, `errorMessage` |
| Category | one category and its products | when it opens and whenever `id` changes | `category`, `products`, `loading`, `errorMessage` |

All state is local to its screen with `useState`; nothing is shared, cached or saved on the device. The
only value passed between screens is the category `id` in the route. Security is enforced by the
database, not the app: see [Data API security](#data-api-security-a8).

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
    themed-text.tsx       used by the web tab bar
    themed-view.tsx       used by the web tab bar
  types/
    category.ts           Category type
    product.ts            Product type
  constants/theme.ts      starter colours and spacing
  hooks/                  starter theme hooks
  global.css              starter web fonts
utils/supabase.ts         Supabase client
assets/                   icons and images
database/                 schema, seed, queries and permissions SQL
postman/                  Data API requests
docs/evidence/            milestone screenshots, also used in Screenshots below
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
  name: string;
  image: string;
  category_id: string; // matches a Category.id
  quantity: string; // pack size, such as "Pack of 10"
  price: number; // INR, the ₹ symbol is added by the UI
};
```

The database ids are numbers. Both screens turn them into strings (to match the route parameter) and
turn `price` into a number.

## Database (A6)

The catalogue schema for Supabase (PostgreSQL) is in [`database/schema.sql`](database/schema.sql).
At this milestone the app did not connect to it; it reads categories from A9 and products from A10.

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
[`database/queries.sql`](database/queries.sql) holds the query exercises.

### What is seeded

6 categories and 25 products. Stationery has 5 products (the odd-count category) and the other five
categories have 4. The 25th product, Exam Clipboard, is seeded with a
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

## Data API security (A8)

[`database/permissions.sql`](database/permissions.sql) makes the catalogue readable, but not writable,
through the Supabase Data API. The app uses this read access from A9.

### Project URL and keys

In your Supabase project, the project URL is under **Project Settings → Data API** and the publishable
key is under **Project Settings → API Keys**. The publishable key is meant for client apps: it only
gets what the `anon` and `authenticated` roles are allowed to do.

The database password and the secret (or `service_role`) key must never go in a client. Anything
shipped in an app can be read by whoever has the app. The password gives direct access to the database,
and the secret key bypasses Row Level Security.

### Three layers

| Layer | Controlled by | Here |
| --- | --- | --- |
| Table exposure | Data API settings (exposed schemas) | `public` is exposed |
| Operations | `grant` and `revoke` | `anon` and `authenticated` may only `select` |
| Rows | RLS policies | one `select` policy per table, `using (true)` |

All rows are public because the whole catalogue is meant to be seen. There are no write grants and no
write policies.

A query that works in the SQL Editor does not prove public access: the editor runs as the database
owner, which is not limited by these grants and policies. The test has to come from outside, using the
publishable key.

### Run order

1. Check that the Data API is enabled and `public` is an exposed schema.
2. Import [`postman/CampusStore.postman_collection.json`](postman/CampusStore.postman_collection.json)
   and set `SUPABASE_URL`, `SUPABASE_KEY` and `CATEGORY_ID` (the id of Stationery) as **Current
   values** only, so they are never exported. `SUPABASE_URL` has no trailing slash.
3. Send request 1 once to record the result before permissions: it should not return the 6 rows.
4. Run [`database/permissions_checks.sql`](database/permissions_checks.sql) one statement at a time.
5. Run `database/permissions.sql` **once**, only if check 2 showed no policies.
6. Run the checks again, then send requests 1 to 6.

### Postman requests

Each request sends the header `apikey: {{SUPABASE_KEY}}` to `{{SUPABASE_URL}}/rest/v1`.

| # | Request | Expected |
| --- | --- | --- |
| 1 | `GET /category?select=*` | 200, 6 rows |
| 2 | `GET /products?select=*` | 200, 25 rows |
| 3 | `GET /products?select=name,price,category_id&category_id=eq.{{CATEGORY_ID}}` | 200, the 5 Stationery products |
| 4 | `GET /products?select=name,price&price=lt.100&order=price.asc` | 200, Sticky Notes 60, Hand Sanitizer 75, Protein Bar 80, Spiral Notebook 90, Instant Noodles 96, Lanyard 99 |
| 5 | `PATCH /products?name=eq.Exam%20Clipboard` with `{"price": 140}` | denied: 401, `permission denied for table products` |
| 6 | `GET /products?select=name,price&name=eq.Exam%20Clipboard` | 200, price still 140 |

Request 5 sends the current price, so the data would not change even if it were allowed.

### What actually happened

- **Before `permissions.sql`:** request 1 returned `200` with an empty list `[]`. The project's default
  grants let the request through, but RLS was on with no policy, so no row was visible.
- **After:** requests 1 to 4 returned the expected rows, and request 6 showed the price still at 140.
- **Denied write:** request 5 returned `401 Unauthorized` with code `42501`,
  `permission denied for table products`. The grant layer stopped it before any row policy was checked.

### Evidence

Screenshots in `docs/evidence/a8/`. Postman shows the variable names, not the URL or key.

| What it shows | Screenshot |
| --- | --- |
| Request 1 before permissions: `200` with `[]` | [1-before-permissions.png](docs/evidence/a8/1-before-permissions.png) |
| Check 2: one SELECT policy per table | [2-policies-check.png](docs/evidence/a8/2-policies-check.png) |
| Check 4: select allowed; insert, update, delete not | [3-grants-check.png](docs/evidence/a8/3-grants-check.png) |
| Request 1 after permissions: the categories | [4-get-categories.png](docs/evidence/a8/4-get-categories.png) |
| Request 2: the products | [5-get-products.png](docs/evidence/a8/5-get-products.png) |
| Request 3: products filtered by category id 16 | [6-category-filter.png](docs/evidence/a8/6-category-filter.png) |
| Request 5: the denied `PATCH` | [7-denied-patch.png](docs/evidence/a8/7-denied-patch.png) |
| Request 6: price unchanged | [8-unchanged-price.png](docs/evidence/a8/8-unchanged-price.png) |

## Live categories (A9)

Home now reads `public.category` with the Supabase JS SDK instead of importing the local array.

- [`utils/supabase.ts`](utils/supabase.ts) creates the client from `EXPO_PUBLIC_SUPABASE_URL` and
  `EXPO_PUBLIC_SUPABASE_KEY`, or exports `null` if either is missing. There is no login, so no session
  is stored.
- Home runs `supabase.from('category').select('id, name, image').order('id')` in a `useEffect` with an
  empty dependency array, so it fetches once each time the screen mounts.
- The effect's cleanup sets an `active` flag to `false`, so a response that arrives after Home is gone
  is ignored.
- Database ids are numbers; they are stored as strings to match the route parameter.

### States

| State | When | Home shows |
| --- | --- | --- |
| Loading | the request is running | a spinner and "Loading categories…" |
| Not connected | a variable is missing | "CampusStore is not connected" and how to set up `.env` |
| Error | the request fails | "Could not load categories" and the error message |
| Empty | no rows come back | "No categories yet" |

The header and search box stay in every state. There is no local fallback.

### Temporary limitation (resolved in A10)

At A9 only Home was live: the category screen still used local arrays, so database edits to products did
not show there. A10 moved that screen to Supabase and deleted the local files.

### Evidence

Screenshots in `docs/evidence/a9/`, taken in Expo Go on an Android phone unless noted.

| What it shows | Screenshot |
| --- | --- |
| Home with the six live categories | [1-home-live.png](docs/evidence/a9/1-home-live.png) |
| A category opened from a live card | [2-category-products.png](docs/evidence/a9/2-category-products.png) |
| A category renamed in the Table Editor (dashboard) | [3-live-category-update-db.png](docs/evidence/a9/3-live-category-update-db.png) |
| Home after a reload, showing the new name with no source edit | [3-live-category-update-mobile.png](docs/evidence/a9/3-live-category-update-mobile.png) |
| Error state, with a wrong project URL in `.env` | [4-fetch-error.png](docs/evidence/a9/4-fetch-error.png) |
| Not-connected state, with no `.env` | [5-not-connected.png](docs/evidence/a9/5-not-connected.png) |
| Empty state | [6-empty-state.png](docs/evidence/a9/6-empty-state.png) |

The category was renamed back afterwards. The project host is hidden in the error screenshot. The empty
state was captured by temporarily adding a filter that matches no row to the query; the filter is not
in the committed code. The round button over the header is Expo Go's developer menu, not part of the app.

## Live products (A10)

The category screen reads both its category and its products from Supabase, so there is no local
catalogue left in the app.

### Queries

```ts
const [categoryResult, productsResult] = await Promise.all([
  supabase.from('category').select('id, name, image').eq('id', id).maybeSingle(),
  supabase
    .from('products')
    .select('id, name, image, quantity, price, category_id')
    .eq('category_id', id)
    .order('id'),
]);
```

- `eq` filters in the database, so only this category's rows are downloaded.
- `maybeSingle` returns one row, or `null` without an error when no category has that id.
- `Promise.all` runs the two requests at the same time and waits for both. If either one returns an
  error, the screen shows that message.

### When it runs

The `useEffect` depends on `[id]`, so it runs when the screen opens and again if the id changes. It
first clears the old category, products and error, so one category's data is never shown for another.
Its cleanup sets an `active` flag to `false`, and a response that arrives after that is ignored.

### Id check

An id that is not a positive whole number, such as `abc`, shows "Category not found" without sending a
request. The database would answer it with a type error, which is not a real request failure.

### States

| State | When | The screen shows |
| --- | --- | --- |
| Loading | the requests are running | a spinner and "Loading products…" |
| Not connected | a variable is missing | "CampusStore is not connected" and how to set up `.env` |
| Request error | either request fails | "Could not load products" and the error message |
| Not found | the id is not valid, or no category has it | "Category not found" |
| Empty category | the category exists with no products | its name, "0 items" and "No products in this category yet" |
| Products | rows come back | name, item count and the two-column grid |

### The layout cell

Each card uses `flex: 1`, so the cards in a row share its width. A lone last card would stretch across
the whole row, so when the count is odd the list gets one extra item that draws an empty `flex: 1`
view. It is only for layout: it is not a `Product`, is never passed to `ProductCard` and is not included
in the item count.

### Evidence

Screenshots in `docs/evidence/a10/`. "Phone" means Expo Go on Android; "web" means the web build in a
narrow browser window, which uses the same code.

| What it shows | Where | Screenshot |
| --- | --- | --- |
| Stationery: 5 live products, last card the same width as the others | web | [1-stationery-products.png](docs/evidence/a10/1-stationery-products.png) |
| Electronics: 4 live products | web | [2-electronics-products.png](docs/evidence/a10/2-electronics-products.png) |
| The ADD alert with the product's name | phone | [3-add-alert.png](docs/evidence/a10/3-add-alert.png) |
| Spiral Notebook's price changed to ₹95 in the Table Editor, shown after reopening | web | [4-live-price-update.png](docs/evidence/a10/4-live-price-update.png) |
| A test product inserted in Electronics, shown after reopening (its image URL failed, so the initial shows) | web | [5-new-product.png](docs/evidence/a10/5-new-product.png) |
| A test category with no products | web | [6-empty-category.png](docs/evidence/a10/6-empty-category.png) |
| "Category not found" for an unknown id | web | [7-not-found.png](docs/evidence/a10/7-not-found.png) |
| Request error in airplane mode | phone | [8-request-error.png](docs/evidence/a10/8-request-error.png) |

The price was set back and the test product and test category were deleted afterwards. The project host
is hidden in the error screenshot.

## Known limitations

- Photos are remote URLs. They need a network connection and can be slow or unavailable; the card then
  shows an initial letter.
- Nothing is cached, so the catalogue cannot be browsed offline.
- There is no retry button or pull to refresh. After an error on the category screen, go back and open
  the category again; on Home, reload the app.
- Database changes appear only on the next fetch: reopen a category, or reload the app for Home.
- The search box shows what you type but does not filter.
- There is no cart or checkout; ADD only shows an alert, and the web build shows nothing.

## Install and run

Needs Node.js and npm.

```bash
npm install
```

Copy the environment file:

```bash
cp .env.example .env
```

Fill in your project URL and publishable key in `.env` (see
[Project URL and keys](#project-url-and-keys)). Never use the secret key. `.env` is git-ignored.

```bash
npx expo start
```

Restart Expo after changing `.env`.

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

These use the seeded database from [A7](#seed-data-and-queries-a7). Remove any test rows afterwards.

| Scenario | Steps | Expected |
| --- | --- | --- |
| Valid category | Tap a card on Home | Its name, item count and only its products, two per row; Back returns to Home |
| Odd count | Open Stationery | "5 items", including Exam Clipboard; the last card is as wide as the others |
| Switching categories | Open one category, go Back, open another | Only the second category's name and products |
| Price edit | Change a product's price in the Table Editor, then reopen its category | The new price, with no source edit |
| New product | Insert a product in the Table Editor, then reopen its category | The product appears and the count goes up |
| Empty category | Insert a category with no products, reload the app and open it | Its name, "0 items" and "No products in this category yet" |
| Not found | In the web build, open `http://localhost:8081/category/99999` and `/category/abc` | "Category not found" for both; Back returns to Home |
| Request error | Load Home, turn on airplane mode, tap a category | "Could not load products" with no crash; reopening after reconnecting works |
| Not connected | Start Expo without the two variables | "CampusStore is not connected" on Home and on a category |
| Search preview | Type in the Home search box, then tap ✕ | ✕ and "Searching for: …" appear, all cards stay; ✕ clears both |
| Tabs | Switch between Home and Explore | Each tab shows its own screen |
| ADD alert | On a phone, tap ADD on a product | An alert with that product's name and "Cart coming soon" (alerts do nothing in the web build) |

## Screenshots

The finished app, from the A9 and A10 evidence.

| Home | Category | ADD |
| --- | --- | --- |
| ![Home with live categories](docs/evidence/a9/1-home-live.png) | ![Stationery with 5 products](docs/evidence/a10/1-stationery-products.png) | ![ADD alert](docs/evidence/a10/3-add-alert.png) |

| Empty category | Not found | Request error |
| --- | --- | --- |
| ![Empty category](docs/evidence/a10/6-empty-category.png) | ![Category not found](docs/evidence/a10/7-not-found.png) | ![Request error](docs/evidence/a10/8-request-error.png) |

## Milestones

| Tag | Added |
| --- | --- |
| `assignment-1` | Static Home screen |
| `assignment-2` | Controlled search and category grid |
| `assignment-3` | Stack, tabs and the dynamic category screen |
| `assignment-4` | Product data, `ProductCard` and filtering |
| `assignment-5` | `FlatList` catalogue, empty and invalid states, Explore content |
| `assignment-6` | Supabase schema with constraints and RLS enabled |
| `assignment-7` | Seed data and SQL query exercises |
| `assignment-8` | Read-only Data API grants, policies and Postman evidence |
| `assignment-9` | Supabase client and live categories on Home |
| `assignment-10` | Live products, local data removed |
