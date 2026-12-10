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
| `src/lib/` | Supabase client, session and the university email check. |
| `src/lib/cerchia.ts` | Cerchia: requests, codes and search. |
| `src/lib/chat.ts` | Plan chat: messages, live updates and the list of chats. |
| `src/lib/plans.ts` | Plan queries and formatting (dates, prices). |
| `src/lib/profile.ts` | My profile: name and photo. Photos are in the Storage bucket `avatars`. |
| `src/preview/` | Example data for screens that are not connected to Supabase yet. Those screens show a "Preview" badge (`PreviewBanner`). |
| `supabase/migrations/` | Database changes in SQL: tables, Row Level Security and triggers. |
| `app.json` | App name, bundle ID, icons and plugins. |
| `eas.json` | Build profiles for EAS: `development`, `preview` and `production`. |

## Backend: Supabase

The app uses [Supabase](https://supabase.com) for accounts and data.

- Copy `.env.example` to `.env` and add the project URL and publishable key. Never commit `.env`.
- Sign-in: the Student enters a university email and gets a code by email. There is no password.
- Only domains in the table `allowed_email_domains` can sign up. The database checks this at sign-up.
- Each new user gets a row in `profiles`.
- In the Supabase dashboard, the "Magic Link" email template must show the code: `{{ .Token }}`.

## Build and ship to iPhone (TestFlight)

This needs the Apple Developer account (Max) and an Expo account. Run it on a Mac or PC, in `mobile/`:

```bash
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --platform ios --profile production --auto-submit
```

- `init` links the app to the Expo account and adds its project ID to `app.json`. Commit that change.
- `build` asks for the Apple ID once. Let EAS create the certificates and the app in App Store Connect.
- EAS builds in the cloud, so you do not need a Mac. When it finishes, the build appears in App Store Connect under TestFlight after about 10–30 minutes.
- The Supabase URL and publishable key for builds are in `eas.json`. They are public by design.

## Open questions

- Bundle ID: `com.cisto.app` is a placeholder. It cannot change after the first upload to App Store Connect.
- App icon and splash: still the Expo defaults. They need a square 1024 × 1024 icon made from the logo.
- University domains: the list starts with `mail.polimi.it` and `polimi.it`. Confirm it before launch.
- Partner accounts: not built yet. They sign up in a different way.
- Dates and times are typed as text (`YYYY-MM-DD`, `HH:MM`). A date picker is a later improvement.
- Cerchia (decided by Max, 10 December 2026): mutual, the other person accepts. People join from a plan, by name or with a personal code. Opening a code connects at once.
- Plan chat (`ORG-18`): only the Organizer and accepted people can read and write. A welcome message shows when someone joins. There are no photos, replies or unread counts yet.
- Preview (phase 1, not saved yet): spending style and options (`ORG-01`), group OK (`ORG-05`), deposit (`ORG-12`, `ORG-13`), shared changes and "Still in?" (`ORG-19`), and Partner offers (`PAR-02`, under Profile). The data lives in memory on each phone and resets when the app restarts. Other people's answers are examples. Deposits use no real payments: conflict C-02 is still open.
- Reminders (`ORG-14` #3) show in the app only. There are no push notifications yet.
- Not built yet from the Must stories: shared interests on a profile (`STU-02` #3, `STU-07` #4), "Program updated" (`ORG-02` #2, conflict C-03), deposits and payments (`ORG-12`, `ORG-13`, conflict C-02).
