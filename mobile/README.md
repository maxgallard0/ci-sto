# Ci sto mobile app

The iOS and Android app for Ci sto, built with [Expo](https://docs.expo.dev) (React Native) and Expo Router.

Read [AGENTS.md](AGENTS.md) before you change code here. The colours, fonts and components follow [docs/design-system.md](../docs/design-system.md).

## Run it

You need Node 20 or later.

```bash
cd mobile
npm install
npx expo start
```

- On your phone: install **Expo Go**, then scan the QR code.
- In a browser: press `w`.

Before you open a pull request, run `npm run typecheck` and `npm run lint`.

## Where things are

| Path | What |
|---|---|
| `src/app/` | Screens. Each file is a route. `_layout.tsx` loads the fonts. |
| `src/components/` | Shared components, for example the "Ci sto" button. |
| `src/constants/theme.ts` | Colour, font, radius and spacing tokens from the design system. |
| `assets/images/` | Logo, app icon and splash image. |
| `app.json` | App name, bundle ID, icons and plugins. |
| `eas.json` | Build profiles for EAS: `development`, `preview` and `production`. |

## Build and ship to iPhone (TestFlight)

This needs the Apple Developer account. Max owns it.

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform ios --profile production
npx eas-cli@latest submit --platform ios
```

EAS builds in the cloud, so you do not need a Mac. After `submit`, add testers in App Store Connect under TestFlight.

## Open questions

- Bundle ID: `com.cisto.app` is a placeholder. It cannot change after the first upload to App Store Connect.
- App icon and splash: still the Expo defaults. They need a square 1024 × 1024 icon made from the logo.
- Backend for accounts, plans and chat: not chosen yet.
