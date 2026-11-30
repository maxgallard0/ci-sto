<!--
How to use this template:
1. Copy this whole file to deliverables/<name>/deliverable.md on your branch team/<name>. Use your first name in lowercase for <name>. If a teammate already uses that first name, add a hyphen and the first letter of your last name in lowercase. For example, use elena-b. If that name is also in use, ask Max which name to use.
2. Replace everything in < >. Delete these instructions and the example lines you do not use.
3. Keep the six sections, in this order. If a section is empty, write "None yet."
4. The rules are in AGENTS.md and deliverables/README.md. The problem definition format is in skills/problem-definition/SKILL.md. The story format is in skills/user-stories/SKILL.md.
-->

# Deliverable: Camila

| | |
|---|---|
| **Author** | Camila |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-11-30 |
| **Type** | User stories and mockups |

## 1. Role or flow

<For each user, the flows you cover and your main idea, in two or three lines.>

- **Student:** <flows and main idea>
- **Organizer:** <flows and main idea>
- **Partner:** <flows and main idea>
- **New ideas:** <short list, or "None yet.">

## 2. Problem definition

### Student

- **Context:** A long weekend or a summer trip with friends from the master's, for example Amsterdam on 5–8 December. Places are chosen from reels and TikToks. Tips come from hosts and locals only once the group is there.
- **Profile:** An international master's student in Milan. Travels with a small group of friends. Finds ideas on Instagram, TikTok and Google Maps reviews. Wants trips that fit their own taste, with tips from people they trust.
- **Job:** When a free weekend comes, I want to join a trip that fits what I like, so I can enjoy it with people I trust.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-STU-CAM-01` | Before | We picked places from reels and TikToks, and we did not know if they were right for us. | Habit | Observed |
| `F-STU-CAM-02` | During | Only once we were there did we get good tips, from Airbnb hosts and locals. | Pull | Observed |
| `F-STU-CAM-03` | Before | I trust some friends more than others, so a recommendation counts only if it comes from the right person. | Anxiety | Observed |
| `F-STU-CAM-04` | Before | I did not say what I wanted from the trip, and during the trip I felt it was not my plan. | Habit | Assumption |

- **Point of view:** A Student needs to know what a trip will feel like before joining, because reels and TikToks do not show if it fits them, and the trusted tips only come once they are there.
- **How might we:** How might we help a Student get tips from people they trust before the trip, not during it?

### Organizer

- **Context:** A student who plans a trip for a group of friends: dates, flights, places and stays. During the trip, the group comes to them with every problem.
- **Profile:** A student who often ends up organising the group trip. Uses flight search sites, Airbnb, social media and a WhatsApp group. Wants the group to enjoy the trip and to share the work.
- **Job:** When I plan a trip for my friends, I want everyone to agree on what we do, so I can enjoy the trip too and not carry it alone.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-ORG-CAM-01` | Before | Flights between two cities decided our dates, not what we wanted. | Push | Observed |
| `F-ORG-CAM-02` | During | I organised everything, the group kept complaining, and I felt alone and unappreciated. | Push | Observed |
| `F-ORG-CAM-03` | Before | Nobody said what they wanted from the trip, so I planned what I like and the others missed going out dancing. | Push | Observed |
| `F-ORG-CAM-04` | During | The group blamed me for problems I could not control, like a broken bathroom or bad wifi at the Airbnb. | Anxiety | Observed |
| `F-ORG-CAM-05` | Before | To book ferries, flights, museums or a rental car, and to know which days places are closed, there is no transport or there is a fair, I check many websites and I do not know which ones to trust. | Push | Observed |

- **Point of view:** An Organizer needs the group to share what they want and own the plan together, because when one person decides everything, they also get the blame for everything.
- **How might we:** How might we help the group agree on what they want before the trip starts?

### Partner

- **Context:** A hostel or a bar in Amsterdam that could host a group of students on a long weekend.
- **Profile:** A small business that receives tourists and groups. Gets customers from booking sites and walk-ins. Wants full nights and good reviews without trouble.
- **Job:** When a student group wants to come, I want to know they will behave and pay, so I can fill my place without losing my other customers.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-PAR-CAM-01` | Before | I worry a student group will be loud and make a mess. | Anxiety | Assumption |
| `F-PAR-CAM-02` | During | I worry a big loud group will scare away my other customers. | Anxiety | Assumption |
| `F-PAR-CAM-03` | After | I worry the group will not pay, or will split the bill and leave some of it unpaid. | Anxiety | Assumption |
| `F-PAR-CAM-04` | Before | A group books or buys tickets and then does not come, because they are tired or a better plan comes up. | Push | Observed |

- **Point of view:** A Partner needs to trust that a student group is real, respectful and will pay, because one bad group can cost them money and regular customers.
- **How might we:** How might we show a Partner that a group is reliable before it arrives?

## 3. User stories

### Student

#### STU-CAM-01 · Find people who want the same kind of trip

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** `STU-CAM-01-A`, `STU-CAM-01-B`
- **Friction:** `F-STU-CAM-04`, `F-STU-CAM-01`

**Story**
As a Student,
I want to answer a few fun "this or that" questions and see who on a trip answered like me,
so that I join trips with people who enjoy the same things.

**Acceptance criteria**
1. Given I am setting up my profile, when I reach the questions, then I see one question at a time with two options, for example "Beach or mountain?" and "Skiing or a book by the fireplace?".
2. Given I tap an option, when the next question opens, then I see how many of the 5 questions are left and I can skip.
3. Given I answered the questions, when I open a trip, then I see how many people in the group I match with and the answers we share.
4. Given I skipped the questions, when I open a trip, then I see "Answer 5 quick questions to see your match" and a button to start.

**Notes and questions**
- Which questions do we ask, and who writes them?

#### STU-CAM-02 · Get local tips for young people before the trip

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-CAM-02`
- **Friction:** `F-STU-CAM-02`

**Story**
As a Student,
I want to see what young locals do in the city I am going to, from public local sources,
so that I find the places they really go and avoid the tourist spots.

**Acceptance criteria**
1. Given I joined a trip to Amsterdam, when I open the trip, then I see a "Where locals go" section with parties, bars and places for our dates.
2. Given I open a tip, when I read it, then I see where it comes from, for example a local student page or an events listing, with a link.
3. Given a tip is an event, when it is not on our dates, then it does not show.
4. Given there are no tips for this city yet, when I open the section, then I see "No local tips yet".

**Notes and questions**
- Who collects and checks these tips? It should be as automatic as possible, for example an AI that reads local pages.

#### STU-CAM-03 · See recommendations from friends with my taste

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-CAM-03`
- **Friction:** `F-STU-CAM-03`

**Story**
As a Student,
I want to see how much I have in common with each friend who recommends a plan,
so that I trust the recommendations from friends who like the same things as me.

**Acceptance criteria**
1. Given friends from my Cerchia recommend a plan, when I open it, then I see their recommendations, with the friends who share most of my interests first.
2. Given I open a recommendation, when I read it, then I see the interests I share with that friend, for example "You both like hiking and museums".
3. Given no friend recommends this plan, when I open it, then I see "No recommendations from your Cerchia yet".

**Notes and questions**
- Some friends are great friends but not good travel partners. Should the Student be able to hide or lower some friends' recommendations, without the friend knowing?

### Organizer

#### ORG-CAM-01 · Get everyone's OK on the plan

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** `ORG-CAM-01-A`, `ORG-CAM-01-B`
- **Friction:** `F-ORG-CAM-03`, `F-ORG-CAM-02`

**Story**
As an Organizer,
I want everyone in the group to confirm the dates, length, budget and type of stay before I book,
so that we decide together and the whole group owns the plan.

**Acceptance criteria**
1. Given I created a trip, when I send the plan to the group, then each person sees the dates, the number of days, the budget per person and the type of stay, with "OK" and "Suggest a change" buttons.
2. Given a person taps "Suggest a change", when I open the plan, then I see their comment next to the part they want to change.
3. Given everyone tapped "OK", when I open the plan, then I see "Everyone agreed" and a button to close the plan.
4. Given someone has not answered, when I open the plan, then I see who is missing and a button to send them a reminder.

**Notes and questions**
- Is there a deadline to answer? What happens if one person never answers?

#### ORG-CAM-02 · Know what each person needs

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-CAM-02`
- **Friction:** `F-ORG-CAM-03`

**Story**
As an Organizer,
I want to see the food needs and allergies of everyone in my trip, and who arrives late or leaves early,
so that I plan meals and days that work for everyone.

**Acceptance criteria**
1. Given a person has food needs or allergies in their profile, when they join my trip, then I see them in the trip summary, for example "1 vegetarian · 1 nut allergy".
2. Given a person joins my trip, when they confirm, then they add their arrival and departure dates.
3. Given nobody has food needs or allergies, when I open the summary, then I see "No food needs".

**Notes and questions**
- Allergies are health data. Does each person choose who can see them?

#### ORG-CAM-03 · See what to book and when

- **User:** Organizer
- **Status:** New idea
- **Priority:** Could
- **Screen:** `ORG-CAM-03`
- **Friction:** `F-ORG-CAM-05`

**Story**
As an Organizer,
I want to see which places need a booking and which days places are closed or free,
so that I plan the days without surprises.

**Acceptance criteria**
1. Given I add a place to the trip, when it needs a booking, then I see "Book ahead" with a link.
2. Given a place is closed on one of our days, when I look at the trip days, then I see a warning on that day.
3. Given a museum is free on one of our days, when I look at the trip days, then I see "Free today" on that day.

**Notes and questions**
- Where does this information come from: Partners, locals or the Organizer?

### Partner

#### PAR-CAM-01 · Know the group is verified

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** `PAR-CAM-01`
- **Friction:** `F-PAR-CAM-01`, `F-PAR-CAM-03`

**Story**
As a Partner,
I want to see that a group is made of verified students and what other Partners said about them,
so that I can accept them without fear.

**Acceptance criteria**
1. Given a group asks to book, when I open the request, then I see how many people come and that all of them have a verified university email.
2. Given other Partners hosted this Organizer before, when I open the request, then I see their ratings.
3. Given it is the Organizer's first trip, when I open the request, then I see "First trip, no ratings yet".

**Notes and questions**
- What can Partners rate, and can the Organizer answer a bad rating?

#### PAR-CAM-02 · Get recommended by students who came before

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-CAM-02-A`, `PAR-CAM-02-B`
- **Friction:** `F-PAR-CAM-02`

**Story**
As a Partner,
I want students who came before to recommend my place,
so that new groups trust me and choose me.

**Acceptance criteria**
1. Given a group finished a trip, when they rate my place, then their recommendation shows on my business profile.
2. Given a Student looks for a place in Amsterdam, when a friend from their Cerchia recommended mine, then they see that recommendation first.

**Notes and questions**
- None

#### PAR-CAM-03 · Make sure the group shows up

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** `PAR-CAM-03`
- **Friction:** `F-PAR-CAM-04`, `F-PAR-CAM-02`

**Story**
As a Partner,
I want the group to confirm how many people come, with a deadline to cancel,
so that I keep the right space and I do not lose a night.

**Acceptance criteria**
1. Given a group books, when I accept, then I see the number of people and the last day to cancel.
2. Given the cancel deadline passed, when people drop out, then I see the new number and the Organizer gets a notice.
3. Given the group did not show up, when I mark it, then it shows in the Organizer's ratings.

**Notes and questions**
- Should the group pay a deposit or a minimum spend before the night?

## 4. Mockups

| Frame | Story | Image or link | Notes |
|---|---|---|---|
| `STU-<ABC>-01` | STU-<ABC>-01 | [STU-<ABC>-01.png](STU-<ABC>-01.png) | <optional> |

- **Figma file:** <link, or "None">
- **Other files (videos, renders, PDFs):** <links, or "None">

<Optional: paste your mockup briefs here, in the format of skills/mockup-brief/SKILL.md.>

## 5. Open questions

- Who collects and checks the local tips in STU-CAM-02: the team, an AI or Partners? It should be as automatic as possible. (team)
- Allergies are health data. Does each person choose who can see them? (team)
- Should a group pay a deposit or a minimum spend to a Partner before the night? (team, partners)
- What happens to the plan in ORG-CAM-01 if one person never answers? (team)
- Which "this or that" questions do we ask in STU-CAM-01? (team)

## 6. Dependencies

- Partner talks, to check the Partner frictions, which are mostly assumptions (week 3 of the 12-week plan).
- A team decision on ratings: who can rate whom (PAR-CAM-01, PAR-CAM-03).
- Public local sources for each city we travel to (STU-CAM-02).
