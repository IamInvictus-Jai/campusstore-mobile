# CampusStore

A campus-essentials browsing app built with Expo, React Native, TypeScript and Expo Router.
It is for browsing only: there is no cart or checkout.

## Assignment 1: static Home screen

- Header with the app name, tagline and campus location (name and location share a flex row)
- Search box with a placeholder (not wired to any state yet)
- Scrollable "Shop by Category" section with introductory text (category cards come in Assignment 2)
- Safe-area handling, all text inside `Text`, styles in `StyleSheet.create`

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

Open the Home tab: the header, search box and "Shop by Category" section are visible. Tap the search
box to type, and on a short screen scroll the category text. No screenshot is committed yet.

## Project layout

```text
src/app/_layout.tsx          root Stack
src/app/(tabs)/_layout.tsx   tab navigator
src/app/(tabs)/index.tsx     Home
src/app/(tabs)/explore.tsx   Explore (starter content)
```
