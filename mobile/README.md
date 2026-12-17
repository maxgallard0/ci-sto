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

## Ship to iPhone with TestFlight

GitHub builds the app and uploads it to TestFlight, the same way as the DRIs app. The workflow is `.github/workflows/ios-testflight.yml`. It runs on every merge to `main` that changes `mobile/`, and by hand from **Actions**, **iOS TestFlight**, **Run workflow**. Nobody needs a Mac.

### One-time setup (Max)

1. In the Apple Developer site, **Certificates, Identifiers & Profiles**, **Identifiers**: register the App ID with the bundle ID from `app.json` (`it.cisto.app`, registered by Max on 17 December 2026). It cannot change after the first upload. `com.cisto.app` belongs to another Apple account.
2. In [App Store Connect](https://appstoreconnect.apple.com): **Apps**, **+**, **New App**, iOS, with that bundle ID. The app name must be free in the App Store.
3. In this repository on GitHub: **Settings**, **Environments**, **New environment**, named `testflight`. Under **Deployment branches**, allow only `main`. Add:
   - Secrets `APP_STORE_CONNECT_KEY_ID`, `APP_STORE_CONNECT_ISSUER_ID` and `APP_STORE_CONNECT_PRIVATE_KEY`. The App Store Connect API key is for the whole account, so the DRIs key works. Copy the private key with `pbcopy < ~/Downloads/AuthKey_<KEY_ID>.p8` so it pastes whole.
   - Variable `APPLE_TEAM_ID`, the team ID of the Apple Developer account.
4. Run the workflow once by hand. After 10–30 minutes the build is in App Store Connect under **TestFlight**.
5. In TestFlight, create an internal group and add the testers. Internal testers (people in the App Store Connect team, up to 100) install at once. External testers need a beta review by Apple the first time, usually about a day.

Without the secrets, the workflow stops at the start and says what is missing in the run summary.

### Build by hand with Xcode

On a Mac with Xcode and CocoaPods, in `mobile/`: run `npm install`, then `npx expo prebuild --platform ios --clean`. Open `ios/Cisto.xcworkspace`, choose your team under **Signing & Capabilities**, raise the build number, then **Product**, **Archive**, **Distribute App**, **App Store Connect**. The `ios/` folder is generated from `app.json`: do not commit it, and do not commit the change prebuild makes to `package.json`.

## Open questions

- Bundle ID: `it.cisto.app`, for iOS and Android. It cannot change after the first upload.
- App icon and splash: the white hand mark on blue for the icon, and the blue logo on cream for the splash. They come from `docs/brand/`.
- University domains: the list starts with `mail.polimi.it` and `polimi.it`. Confirm it before launch.
- Partner accounts: not built yet. For now a Partner joins through an invitation from Max. The Partner screens are a preview under Profile, "See the app as a Partner".
- Times are typed as text (`HH:MM`). Dates use a calendar picker.
- Cerchia (decided by Max, 10 December 2026): mutual, the other person accepts. People join from a plan, by name or with a personal code. Opening a code connects at once.
- Plan chat (`ORG-18`): only the Organizer and accepted people can read and write. A welcome message shows when someone joins. There are no photos, replies or unread counts yet.
- Preview (phase 1, not saved yet): deposit (`ORG-12`, `ORG-13`) and Partner offers (`PAR-02`, under Profile). The data lives in memory on each phone and resets when the app restarts. Other people's answers are examples. Deposits use no real payments: conflict C-02 is still open.
- Saved in Supabase (phase 2): interests on the profile, the feed badge "People who like ..." (`STU-04`), "You both like ..." on a plan (`STU-07` #4), group interests for the Organizer (`ORG-09`), the welcome message with interests (`STU-19`), "Add top 3 to the program" from an activity vote, "Add people from <trip>" in the Cerchia tab after a trip ends (`STU-24`), and other open plans after a "no" (`STU-13`).
- Saved in Supabase (phase 4B, block 1): polls and votes (`STU-20`, `ORG-06`, `ORG-08`, `ORG-10`, `ORG-11`), the group budget (`ORG-03`, each answer without a name: nobody reads the table directly, only the amounts), the pinned ice-breaker (`ORG-20` #4), tips for a city from me and my Cerchia (`STU-15`, `ORG-15`), the plan's places (`ORG-16`), recommendations from my Cerchia (`STU-17`), and "Cerchia only" plans (`ORG-21`), checked in the database when someone says Ci sto. Polls and places update live.
- Saved in Supabase (phase 4B, block 2): costs and who owes whom, where each person marks their own share as paid and no money moves in the app (`STU-22`, `ORG-22`); food needs on the profile, which only the Organizers of my trips can read, and the days I am there (`ORG-07`); and shared changes with "Still in?" (`ORG-19`), also when the Organizer edits the dates or the city of a published plan.
- Saved in Supabase (phase 4B, block 3): the trip album, in a private storage bucket that only the plan's members can open, where each person adds and removes their own photos (`STU-23`); and rating a place after the trip plus private reports, which only their author can read for now (`ORG-23`). Places will see ratings when Partner accounts open.
- Saved in Supabase (phase 4B, block 4): the spending style and its options, also in the feed search (`ORG-01`); the group OK on dates, days, budget and stay, where each person answers for themselves and only the Organizer reminds, closes or starts again (`ORG-05`); "Vibe updated by N new people" since I last opened the plan (`STU-11` #3); a reward for joining now, which the database gives to whoever says Ci sto in time (`STU-12`); a saving plan that only I see (`STU-14`); themed routes, who chose each theme and the stop each person is at (`STU-21`); booking links and the days a place is closed or free, with the trip days (`ORG-04`); and photos and short videos of a place, up to 50 MB each, in the private trip bucket (`ORG-17`).
- "New to the group" (`ORG-20`): the welcome message (#1), the badge for people the Organizer does not know yet (#2) and the pinned ice-breaker (#4) use saved data. A meetup linked to the plan (#3) is not built yet.
- Preview (phase 3, Partner, not saved yet): tabs Bookings, Calendar, Offers and Profile (conflict C-12). Group offers with days, group price, group size and a student preview (`PAR-03`, `PAR-15`); bookings with date, size, last day to cancel and size changes (`PAR-05`, `PAR-06`); paid places, and "Confirm" only when every place is paid (`PAR-08`, `PAR-09`, conflict C-10); verified students, members and ratings from other Partners, with no points or strikes (`PAR-10`, `PAR-11`, `PAR-12`, conflict C-07); house rules that the Organizer and each member accept (`PAR-13`, `PAR-14`, `PAR-15`, conflict C-08); groups per evening, waiting list and "Full this week" (`PAR-07`); rating a group and marking a no-show after the stay (`PAR-05` #3, `PAR-18`, conflict C-09); the Partner page, score and recommendations from students (`PAR-01`, `PAR-17`); and the Partner Convent, with no date yet (`PAR-19`). The Organizer books from the plan ("Book a Partner"). Bookings from other groups are examples.
- Saved in Supabase (phase 4): the languages of a plan and a language filter in the feed (`STU-05`), five "this or that" questions on the profile and "You match with N people" on a plan (`STU-01`), and "Plan something again" with people from an ended trip (`STU-25`). That plan is published at once so the invitations can go out, so it is public.
- Preview (phase 4, not saved yet): local experiences (`STU-06`), home kits and the return reminder (`PAR-04`), and come back offers after a stay (`PAR-16`). They are Partner features and wait for Partner accounts.
- Deferred: sharing to Ci sto from other apps (`STU-03`) needs a native share extension. Changing the look of the vibe (`STU-11`) needs a decision in the design system.
- Reminders (`ORG-14` #3) show in the app only. There are no push notifications yet.
- Not built yet from the Must stories: "Program updated" (`ORG-02` #2, conflict C-03) and real payments for deposits (`ORG-12`, `ORG-13`, conflict C-02).
