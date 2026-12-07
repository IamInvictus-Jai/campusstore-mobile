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
- Tapping a card shows an alert with its name (navigation comes in Assignment 3)

Category photos are loaded from [Unsplash](https://unsplash.com). If one is slow or fails, the card
shows the category's initial in its place, with the name below.

The Explore tab is still the Expo starter screen.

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
3. Scroll to see all the category cards, then tap one to see its alert.

Check the alert on a phone with Expo Go: `Alert.alert` does nothing in the web build.
No screenshot is committed yet.

## Project layout

```text
src/app/_layout.tsx          root Stack
src/app/(tabs)/_layout.tsx   tab navigator
src/app/(tabs)/index.tsx     Home
src/app/(tabs)/explore.tsx   Explore (starter content)
src/components/CategoryCard.tsx
src/data/categories.ts       Category type and data
```
