<!--
How to use this template:
1. Copy this whole file to deliverables/<name>/deliverable.md on your branch team/<name>. Use your first name in lowercase for <name>. If a teammate already uses that first name, add a hyphen and the first letter of your last name in lowercase. For example, use elena-b. If that name is also in use, ask Max which name to use.
2. Replace everything in < >. Delete these instructions and the example lines you do not use.
3. Keep the six sections, in this order. If a section is empty, write "None yet."
4. The rules are in AGENTS.md and deliverables/README.md. The problem definition format is in skills/problem-definition/SKILL.md. The story format is in skills/user-stories/SKILL.md.
-->

# Deliverable: Amber

| | |
|---|---|
| **Author** | Amber |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-12-01 |
| **Type** | User stories and mockups |

## 1. Role or flow

Coming next.

## 2. Problem definition

### Student

- **Context:** Milan, during a master's degree. Free weekends and short trips, like Amsterdam (5–8 December). Trip ideas come from social media, from travel creators who share their own trips.
- **Profile:** A master's student in Milan who gets trip inspiration from travel creators she follows on social media. She does not start plans herself and joins when someone invites her. She wants trips with a set schedule of cool things booked in advance, like museums or ice skating, plus free time of her own.
- **Job:** When I see a trip online that inspires me, I want to join a trip that already has the best things planned, with free time left for me, so I can see a new place the way I imagined it, without organising it all myself.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-STU-AMB-01` | Before | I avoid fixed dates because something better might come up, or I might be tired. | Anxiety | Observed |
| `F-STU-AMB-02` | Before | I won't join a group of strangers unless I can see the vibe and the people first. | Anxiety | Observed |
| `F-STU-AMB-03` | Before | I want advice from locals and friends who have been there, not random reviews. | Pull | Observed |
| `F-STU-AMB-04` | Before | I can't tell if a plan is worth my money compared to my other options. | Push | Observed |
| `F-STU-AMB-05` | Before | I never start plans myself. I wait for someone to push me. | Habit | Observed |

- **Point of view:** A Student who gets so many ideas and has so many options and opportunities needs commitment and one set plan, because if not, nothing will become reality.
- **How might we:**
  - How might we make saying "I'm in" feel confident for a Student who worries a better option might come up?
  - How might we help a Student get a feel for a group and its vibe before they join?
  - How might we give a Student a push to commit, without making them feel pressured?

### Organizer

- **Context:** Student, it's after summer break. A student plans a short annual trip, with her long distance friends to Scotland and Ireland. Planning happens in a shared doc and with phone calls.
- **Profile:** A student who has co-organised trips with a friend in a shared doc. She plans for people with different budgets and different energy levels. She wants everyone to enjoy the trip without burning herself out.
- **Job:** When I feel inspired to travel and see a new place, I want to take matters into my own hands and plan the trip, so I can make it happen with people I like instead of waiting for someone else.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-ORG-AMB-01` | Before | We had different budgets, and that was hard to manage. | Push | Observed |
| `F-ORG-AMB-02` | Before | She wanted to see much more than I did. I was afraid to dim her enthusiasm, and afraid I'd get tired. | Anxiety | Observed |
| `F-ORG-AMB-03` | Before | Trying to please everyone while planning was tiring. | Push | Observed |
| `F-ORG-AMB-04` | Before | People like me avoid fixed dates, so I don't know who is really coming. | Anxiety | Assumption |

- **Point of view:** An Organizer who plans a trip for friends with different budgets and energy levels needs a way to bring everyone's budgets and wishes together in one place, because otherwise differences come up late, she hides her own limits, and she wears herself out trying to please everyone.
- **How might we:**
  - How might we help an Organizer see everyone's budget and wishes early, before plans are made?
  - How might we help an Organizer manage different budgets, avoiding excluding people but also attending to those with bigger pockets?
  - How might we help an Organizer merge everyone's wishes into one plan the whole group is happy with?

### Partner

- **Context:** A hostel in Amsterdam, for trips like the team's Amsterdam trip (5–8 December). Students and young travellers book beds for affordable prices in group and single rooms.
- **Profile:** A medium to large sized hostel in Amsterdam, used to young travellers and groups. It wants to accept big bookings, due to the financial benefit. But it struggles with the house rules being broken by this segment of the market, which often disturbs other guests and their reputation.
- **Job:** When a student group wants to book beds with us, I want to know the group is respectful and trustworthy.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-PAR-AMB-01` | Before | I'm not sure a student group is real and will show up, and group bookings keep changing until the last minute. | Anxiety | Assumption |
| `F-PAR-AMB-02` | Before | Outside peak weekends and holidays, many of my beds stay empty. | Push | Assumption |
| `F-PAR-AMB-03` | Before | With a big group, the risk of damage, broken rules and liability goes up, so I ask for deposits or group contracts. | Anxiety | Assumption |
| `F-PAR-AMB-04` | During | Enforcing house rules (curfew, alcohol, smoking, occupancy) and safety procedures is harder with a big group, and it can overwhelm my normal capacity. | Push | Assumption |
| `F-PAR-AMB-05` | After | I want student groups to come back and recommend us, but I have no way to stay in touch with them. | Pull | Assumption |

- **Point of view:** An Amsterdam hostel that wants to fill its quiet weeks with student groups needs to trust that a group is real, committed and will respect the house rules, because big groups bring more risk of no-shows, damage and safety problems than its usual guests.
- **How might we:**
  - How might we help a hostel trust a student group before it says yes?
  - How might we help a student group show a hostel that it will respect its terms and house rules?
  - How might we help a big group of students take care of the place and the rules, even when nobody is supervising them?


## 3. User stories
## 3. User stories
 
### Student
 
#### STU-AMB-01 · Save travel inspiration into my trip library
 
- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-AMB-01-A`, `STU-AMB-01-B`
- **Friction:** `F-STU-AMB-03`
**Story**
As a Student,
I want to save links to posts and videos from social media into my own trip library,
so that my inspiration turns into recommendations and real trips I can join.
 
**Acceptance criteria**
1. Given I copied a link to an Instagram or TikTok post, when I paste it into "Add to my library", then I see the post as a card in my library, with the place it is about.
2. Given my library has saved places in Amsterdam, when I open the Amsterdam folder, then I see Ci sto plans in Amsterdam that match my saved places.
3. Given a friend in my Cerchia or a local recommends a place I saved, when I open that card, then I see their name and their recommendation.
4. Given the link does not work or the app cannot find a place in it, when I paste it, then I see "We couldn't read this link" and I can add the place by hand.
**Notes and questions**
- Inspired by apps that turn saved social media posts into a personal map or guide.
- Which platforms do we support first: Instagram, TikTok, YouTube?
#### STU-AMB-02 · Feel the vibe of a trip before I join
 
- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-AMB-02-A`, `STU-AMB-02-B`
- **Friction:** `F-STU-AMB-02`
**Story**
As a Student,
I want each trip page to have its own look, with stickers, photos and videos chosen by the group,
so that I can feel the vibe of the trip and its people before I say "Ci sto".
 
**Acceptance criteria**
1. Given the Organizer chose a theme and stickers for the trip, when I open the trip page, then I see the trip's own colours, stickers and cover video at the top.
2. Given people already joined the trip, when I scroll the trip page, then I see their first names, profile photos and interests.
3. Given I like the vibe, when I tap "Ci sto", then I see "Request sent".
4. Given the Organizer did not customise the page yet, when I open it, then I see the standard Ci sto trip page with the dates, price and places.
**Notes and questions**
- The Organizer designs the page (theme, stickers, cover video). This needs its own Organizer story later.
- Can people who joined add stickers and photos too, or only the Organizer?
#### STU-AMB-03 · Peek into the trip community before I commit
 
- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** `STU-AMB-03-A`, `STU-AMB-03-B`
- **Friction:** `F-STU-AMB-02`, `F-STU-AMB-05`
**Story**
As a Student,
I want to read the Organizer's updates in the trip community before I join,
so that I feel part of the group and get the push I need to commit.
 
**Acceptance criteria**
1. Given I have not joined the trip yet, when I open the "Community" tab of the trip, then I see the Organizer's announcements, but not the group chat.
2. Given the Organizer posts an update, like "Only 3 spots left", when I open the trip, then I see the update pinned at the top.
3. Given my request is accepted, when I open the "Community" tab, then I can read and write in the group chat.
4. Given the Organizer has not posted anything yet, when I open the "Community" tab, then I see "No updates yet" and the "Ci sto" button.
**Notes and questions**
- Group chat is Defined. Announcements and a preview for people who have not joined yet extend it.
- Like a WhatsApp community: one announcements channel from the Organizer, plus the group chat.
### Organizer
 
#### ORG-AMB-01 · Split my trip into interest tiers
 
- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** `ORG-AMB-01-A`, `ORG-AMB-01-B`
- **Friction:** `F-ORG-AMB-01`
**Story**
As an Organizer,
I want to split my trip into a shared base price and interest tiers, such as Foodie, Active, Culture and Night out,
so that people with different budgets can join the same trip without me managing every budget by hand.
 
**Acceptance criteria**
1. Given I am creating a trip, when I set the base price (travel and hostel), then I see it as "Ci sto base" on the trip preview.
2. Given I add a tier, such as "Foodie: food tour and dinner, +45 €", when I save it, then the tier shows under the base price with its activities and its price.
3. Given a Student joins, when they pick a tier or only the base, then I see each person's choice and the total per tier in my trip dashboard.
4. Given I try to publish a tier without a price, when I tap "Publish", then I see "Add a price to this tier" and the trip is not published.
**Notes and questions**
- Six ways the budget split could look:
  1. **Interest tiers:** Foodie, Active, Culture, Night out and Saver, each a bundle on top of the base.
  2. **Base plus add-ons:** everyone pays the base, then picks single activities, like a museum pass, ice skating or a bar crawl.
  3. **Budget slider:** each person sets their maximum when they join, and the app shows which add-ons fit.
  4. **"Ci-out":** opt out of one activity without leaving the trip.
  5. **Upfront price:** the full price and its breakdown are visible before anyone taps "Ci sto".
  6. **Payday timing and early bird:** a lower price for people who join early, and payments due after the usual student payday.
- Which of these do we test on the Amsterdam trip?
#### ORG-AMB-02 · Let the group vote on activities
 
- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-AMB-02-A`, `ORG-AMB-02-B`
- **Friction:** `F-ORG-AMB-03`
**Story**
As an Organizer,
I want people who joined to vote for their favourite activities,
so that the plan comes from the group and I do not have to please everyone alone.
 
**Acceptance criteria**
1. Given I add 5 activity options to a poll, when I post it, then everyone who joined sees it and can pick up to 3.
2. Given people voted, when I open the poll, then I see the activities ranked by votes.
3. Given I close the poll, when I tap "Add top 3 to plan", then the 3 activities appear in the trip schedule.
4. Given nobody voted yet, when I open the poll, then I see "No votes yet" and a button to remind the group.
**Notes and questions**
- Can locals' recommendations count as extra votes?
- Option for a "surprise mix": the Organizer keeps one activity secret.
#### ORG-AMB-03 · Know who is really coming
 
- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** `ORG-AMB-03-A`
- **Friction:** `F-ORG-AMB-04`
**Story**
As an Organizer,
I want people to confirm their place with a deposit before a deadline,
so that I know who is really coming before I book the hostel.
 
**Acceptance criteria**
1. Given I set a deposit and a deadline, when a Student is accepted, then they see the deposit amount and the deadline on the trip page.
2. Given a Student pays the deposit, when I open my list of people, then I see them under "Confirmed".
3. Given the deadline passed and a Student did not pay, when I open my list, then I see them under "Not confirmed", and their spot is free for someone else.
4. Given everybody confirmed, when I open the trip dashboard, then I see "All confirmed" and the number of beds to book.
**Notes and questions**
- Who holds the deposit: Ci sto, the Organizer or the Partner?
- Can two people organise together, with different roles (co-organizer)?
### Partner
 
#### PAR-AMB-01 · Check a group's trust score before I accept
 
- **User:** Partner
- **Status:** New idea
- **Priority:** Must
- **Screen:** `PAR-AMB-01-A`, `PAR-AMB-01-B`
- **Friction:** `F-PAR-AMB-01`, `F-PAR-AMB-03`
**Story**
As a Partner,
I want to see a group's trust score, based on how its members behaved on past trips,
so that I can accept student groups with less risk of damage and no-shows.
 
**Acceptance criteria**
1. Given a group asks to book, when I open the request, then I see the group's total trust score, the number of people and the Organizer's name.
2. Given I want more detail, when I tap the score, then I see how many members have past trips and how many lost points for misbehaving.
3. Given the group is new and has no past trips, when I open the request, then I see "New group, no score yet" and the deposit they paid.
4. Given I accept the request, when I tap "Accept", then the group sees "Booking confirmed" and the Organizer becomes the person responsible for the group.
**Notes and questions**
- Students see their own points. Do other Students see them too?
- The group score works as a promise to the Partner that the group will behave.
#### PAR-AMB-02 · Set house rules and rate the group after the stay
 
- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** `PAR-AMB-02-A`, `PAR-AMB-02-B`
- **Friction:** `F-PAR-AMB-04`
**Story**
As a Partner,
I want every member of a group to accept my house rules before the stay, and to rate the group after it,
so that the group knows the rules and takes care of the place even when nobody supervises them.
 
**Acceptance criteria**
1. Given I wrote my house rules (curfew, alcohol, smoking, occupancy and safety), when a group books, then each member sees the rules and must tap "I accept" before the booking is confirmed.
2. Given a member has not accepted the rules, when I open the booking, then I see their name under "Rules not accepted yet".
3. Given the stay is over, when I rate the group, then I can mark broken rules, and the members lose points on their profile.
4. Given the group followed all rules, when I rate it, then the group's trust score goes up.
**Notes and questions**
- Who checks that a Partner's rating is fair? Can a Student answer a rating?
#### PAR-AMB-03 · Join the Ci sto Partner Convent
 
- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-AMB-03-A`
- **Friction:** `F-PAR-AMB-02`, `F-PAR-AMB-05`
**Story**
As a Partner,
I want to join a network of trusted Ci sto Partners in my city and in other cities,
so that I meet other businesses, get new student groups and grow my business in quiet weeks.
 
**Acceptance criteria**
1. Given my Partner score from student groups is high enough, when I open my Partner profile, then I see "You're invited to the Ci sto Partner Convent".
2. Given I joined the Convent, when I open it, then I see the other Partners in my city, the next Convent event and its board.
3. Given my Partner score is too low, when I open my profile, then I see what score I need to join.
4. Given a student group rates my stay, when I open my profile, then I see my new Partner score.
**Notes and questions**
- Partners are scored too: groups rate how well the Partner handled them.
- Who sits on the Convent board, and what does a Partner get from it?

## 4. Mockups

| Frame | Story | Image or link | Notes |
|---|---|---|---|
| `STU-<ABC>-01` | STU-<ABC>-01 | [STU-<ABC>-01.png](STU-<ABC>-01.png) | <optional> |

- **Figma file:** <link, or "None">
- **Other files (videos, renders, PDFs):** <links, or "None">

<Optional: paste your mockup briefs here, in the format of skills/mockup-brief/SKILL.md.>

## 5. Open questions

- <Question> (who should answer: <Max / team / partner / unknown>)

## 6. Dependencies

- <What your work needs from other people, partners or team decisions>
