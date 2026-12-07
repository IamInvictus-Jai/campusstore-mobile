# CampusStore

A campus-essentials browsing app built with Expo, React Native, TypeScript and Expo Router.
It is for browsing only: there is no cart or checkout.

## Assignment 1: static Home screen

- Header with the app name, tagline and campus location (name and location share a flex row)
- Search box with a placeholder (not wired to any state yet)
- Scrollable "Shop by Category" section with introductory text (category cards come in Assignment 2)
- Safe-area handling, all text inside `Text`, styles in `StyleSheet.create`

## Assignment 2: interactive Home and category grid

- Controlled search box (`searchQuery` state with `value` and `onChangeText`)
- Clear (✕) button, shown only when the box is not empty
- "Searching for: …" preview when the trimmed query is not empty; categories are not filtered yet
- Typed `Category` data for six campus categories in `src/data/categories.ts`
- Reusable `CategoryCard` (image, name, accessible `Pressable`, `onPress` callback)
- Two-column grid built from the array with `map` and `flexWrap`
- Tapping a card showed an alert with its name (replaced by navigation in Assignment 3)

Category photos are loaded from [Unsplash](https://unsplash.com). If one is slow or fails, the card
shows the category's initial in its place, with the name below.

The Explore tab is still the Expo starter screen.

## Assignment 3: category navigation

- The root `Stack` holds the tabs (header hidden) and the category screen (header with Back)
- One dynamic screen, `src/app/category/[id].tsx`, serves every category
- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`
- The screen reads `id` with typed `useLocalSearchParams` and looks it up with `categories.find`
- A known id showed the category name and a placeholder (replaced by products in Assignment 4)
- An unknown id (such as `/category/999`) shows "Category not found" under the title "Category"
- The root layout's `anchor` setting keeps Home under a directly opened category, so Back still works

```text
Home tab ── tap a card ──▶ /category/[id] ── known id ───▶ name + products
   ▲                              │       └─ unknown id ─▶ Category not found
   └──────────── Back ────────────┘
```

## Assignment 4: products and reusable cards

- `src/data/products.ts` exports the `Product` type and 24 products, four in each category
- Each product points to its category through `categoryId`, which matches a `Category.id`
- `price` is a plain number in rupees; the ₹ symbol is added by the UI
- The category screen shows `products.filter((product) => product.categoryId === id)`
- Reusable `ProductCard` takes `product` and `onAdd: (product: Product) => void`
- Each card shows the photo, name (up to two lines), pack size, price and an ADD button
- ADD only shows a "Cart coming soon" alert titled with the product name; nothing is counted or stored
- The cards form a two-column grid with `ScrollView`, `map` and `flexWrap` (`FlatList` comes in Assignment 5)

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `string` | unique, used as the list key |
| `categoryId` | `string` | the category the product belongs to |
| `name` | `string` | product name |
| `price` | `number` | price in INR |
| `quantity` | `string` | pack size, such as "Pack of 10" |
| `image` | `string` | remote photo URL |

Product photos also come from Unsplash, with the same initial-letter fallback as the category cards.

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

## Demo

On the Home tab:

1. Type in the search box: the ✕ button and "Searching for: …" preview appear, and all six cards stay.
2. Tap ✕: the box empties and both disappear.
3. Scroll to see all the category cards, then tap one: its screen lists only that category's products.
4. Tap ADD on a product: on a phone, an alert shows its name and "Cart coming soon"
   (React Native alerts do nothing in the web build).
5. Tap Back to return to Home, then switch between the Home and Explore tabs.

To see the not-found screen, open `http://localhost:8081/category/999` while the web build is running.
No screenshot is committed yet.

## Project layout

```text
src/app/_layout.tsx          root Stack
src/app/(tabs)/_layout.tsx   tab navigator
src/app/(tabs)/index.tsx     Home
src/app/(tabs)/explore.tsx   Explore (starter content)
src/app/category/[id].tsx    category screen
src/components/CategoryCard.tsx
src/components/ProductCard.tsx
src/data/categories.ts       Category type and data
src/data/products.ts         Product type and data
```
