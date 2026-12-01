# Deliverable: Riccardo

| | |
|---|---|
| **Author** | Riccardo |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-12-02 |
| **Type** | User stories and mockups |

## 1. Role or flow

- **Student:** Find plans and local experiences, know the full price before joining, and keep the people met on a trip. Main idea: planning is easy today with AI. What a Student cannot get alone is good local tips, a known price and new people they can trust.
- **Organizer:** Create a plan for a group, get a clear yes, fit everyone's budget and choose activities together. Main idea: the Organizer should not carry every decision alone.
- **Partner:** Get found and recommended by students, and publish group offers at a student price. Main idea: small places are invisible if they are not first online. Recommendations from trusted people can change that.
- **New ideas:** Local experiences run by Partners in a GetYourGuide-style format (`STU-RIC-03`). Ask the group for their budget (`ORG-RIC-02`). Group vote on activities (`ORG-RIC-03`). Partner view of confirmed and paid places (`PAR-RIC-03`).

## 2. Problem definition

### Student

- **Context:** Milan, during university. Weekend and summer trips on a small budget, with friends. Plans start in WhatsApp groups, and many students now plan with AI assistants.
- **Profile:** A university student who travels often and low cost with friends. Plans trips with AI and their own experience. Has joined an organised student trip with a travel agency and liked it.
- **Job:** When I have a few free days, I want to go on a trip with good local experiences and new people at a price I know before I leave, so I can have fun without bad surprises.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-STU-RIC-01` | During | In a new city I do not know which places are good, and we end up in tourist-trap restaurants. | Push | Observed |
| `F-STU-RIC-02` | Before | I want a trip where everything is organised and I know the full price before I go. | Pull | Observed |
| `F-STU-RIC-03` | During | If I travel without my friends, I want a person in charge I can trust and ask for help. | Anxiety | Observed |
| `F-STU-RIC-04` | After | I went with my friends and stayed with them, so the new friendships stayed light. | Habit | Observed |

- **Point of view:** A Student who travels on a small budget needs a trip with a known price and people they can trust, because organising is easy now but finding good local experiences and new friends is not.
- **How might we:**
  - How might we help a Student find the local experiences that only people who know the place recommend?
  - How might we help a Student feel safe when they join a trip without their friends?
  - How might we help a Student stay in touch with the new people they meet on a trip?

### Organizer

- **Context:** Summer trips with a group of 7 to 10 friends. The Organizer plans the trip, the activities and the budget, mostly in group chats.
- **Profile:** The student who always organises the group's trips. Good at finding cheap flights and planning with AI. Feels responsible for the group having a good time.
- **Job:** When I organise a trip for my group, I want everyone to agree on a plan that fits their budgets, so we all enjoy it and nobody blames me if something goes wrong.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-ORG-RIC-01` | Before | I have to convince everyone in the group to say yes to the same trip. | Push | Observed |
| `F-ORG-RIC-02` | Before | Everyone has a different budget, and I must find a trip that fits all of them. | Push | Observed |
| `F-ORG-RIC-03` | During | If an activity I planned is not fun, my friends are a bit angry with me. | Anxiety | Observed |
| `F-ORG-RIC-04` | Before | When I plan a city trip, I do not know the special local experiences, so we miss them. In Warsaw we missed the cheap shooting ranges. | Pull | Observed |

- **Point of view:** A student who organises trips for friends needs a way to agree on a plan and a budget with everyone, because when an activity goes wrong, the group blames them.
- **How might we:**
  - How might we help an Organizer get a clear yes from the whole group?
  - How might we help a group choose activities together, so the Organizer does not decide alone?

### Partner

- **Context:** A small local business that students could use on a trip: a hostel, an activity such as a shooting range, or a bar near a university.
- **Profile:** A small business with no big marketing budget. Depends on search results, AI assistants, social media and booking sites to be found.
- **Job:** When I have free places, I want student groups to find me and book, so I can fill those places without big marketing costs.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-PAR-RIC-01` | Before | If we are not in the first results on AI assistants, social media or Booking, students do not find us. | Push | Assumption |
| `F-PAR-RIC-02` | Before | Students choose mostly on price, so we must compete with the cheapest places. | Push | Assumption |
| `F-PAR-RIC-03` | Before | When a group books through a new channel, we do not know if they will really come. | Anxiety | Assumption |

- **Point of view:** A small local business needs to reach student groups without big marketing costs, because students only find the places that show up first online, and they choose on price.
- **How might we:**
  - How might we help a small Partner get recommended to students by people they trust?
  - How might we help a Partner trust that a student group will really come?

## 3. User stories

### Student

#### STU-RIC-01 · See local tips for places in a city

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-RIC-01-A`, `STU-RIC-01-B`
- **Friction:** `F-STU-RIC-01`

**Story**
As a Student,
I want to see places in a city that locals and people in my Cerchia recommend,
so that I do not end up in tourist-trap restaurants.

**Acceptance criteria**
1. Given I open a plan in a city, when I tap "Local tips", then I see a list of places with the name of the person who recommends each one.
2. Given a person in my Cerchia recommends a place, when I see the list, then their recommendation is at the top with the label "From your Cerchia".
3. Given nobody recommends a place in this city yet, when I tap "Local tips", then I see "No tips yet for this city".

**Notes and questions**
- Who counts as a "local": a student who lives in the city, or anybody who lives there?

#### STU-RIC-02 · See the full price before I join

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** `STU-RIC-02-A`, `STU-RIC-02-B`, `STU-RIC-02-C`
- **Friction:** `F-STU-RIC-02`

**Story**
As a Student,
I want to see the full price of a trip and what it includes before I tap "Ci sto",
so that I know I will not pay extra costs during the trip.

**Acceptance criteria**
1. Given I open a trip, when the page loads, then I see the total price per person above the "Ci sto" button.
2. Given I tap the price, when the details open, then I see what is included and what is not included, for example travel, sleep and activities.
3. Given the Organizer has not set a price yet, when I open the trip, then I see "Price to be confirmed" instead of a price.

**Notes and questions**
- Does the price include the flight, or only what happens on site?

#### STU-RIC-03 · Find and join local experiences on my own

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** `STU-RIC-03-A`, `STU-RIC-03-B`, `STU-RIC-03-C`
- **Friction:** `F-STU-RIC-03`

**Story**
As a Student,
I want to find local experiences run by a Partner, with a fixed price and reviews, and join other students who go,
so that I know an experienced person is in charge when I travel without my friends.

**Acceptance criteria**
1. Given I open an experience, when the page loads, then I see the price per person, the duration, what is included and the name of the Partner who runs it.
2. Given people in my Cerchia did this experience, when I open it, then I see their reviews first.
3. Given the experience has no reviews yet, when I open it, then I see "New on Ci sto" instead of a rating.
4. Given I decide to go, when I tap "Ci sto", then I see "Request sent".

**Notes and questions**
- The format is like GetYourGuide: experiences run by Partners, with a fixed price and reviews.
- Does Ci sto check a Partner before their first experience goes live?

#### STU-RIC-04 · Stay in touch with people I met on a trip

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-RIC-04-A`
- **Friction:** `F-STU-RIC-04`

**Story**
As a Student,
I want to add the people I met on a trip to my Cerchia when the trip ends,
so that the new friendships do not get lost when we go back to our old group chats.

**Acceptance criteria**
1. Given a trip I joined has ended, when I open the app, then I see "Add people from Amsterdam to your Cerchia" with the list of people on the trip.
2. Given I see the list, when I tap "Add" next to a person, then the button changes to "Request sent".
3. Given everybody on the trip is already in my Cerchia, when the trip ends, then I do not see this message.

**Notes and questions**
- Does the other person need to accept, or is the Cerchia one-way?

### Organizer

#### ORG-RIC-01 · Propose a trip to my group and see who is in

- **User:** Organizer
- **Status:** Defined
- **Priority:** Must
- **Screen:** `ORG-RIC-01-A`, `ORG-RIC-01-B`
- **Friction:** `F-ORG-RIC-01`

**Story**
As an Organizer,
I want to send a trip to my friends and see who taps "Ci sto",
so that I get a clear yes or no from everyone without asking each person in the chat.

**Acceptance criteria**
1. Given I published a trip, when I invite friends from my Cerchia, then each friend gets the trip with the "Ci sto" button.
2. Given friends answered, when I open my trip, then I see three lists: "In", "Not going" and "No answer yet".
3. Given a friend has not answered after I invited them, when I tap "Remind", then they get a reminder and I see "Reminder sent".

**Notes and questions**
- Is there a deadline to answer, after which the place goes to someone else?

#### ORG-RIC-02 · Ask the group's budget before I choose the trip

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-RIC-02-A`, `ORG-RIC-02-B`, `ORG-RIC-02-C`
- **Friction:** `F-ORG-RIC-02`

**Story**
As an Organizer,
I want each person in my group to tell me their maximum budget before I choose the trip,
so that I choose a trip that everyone can pay for.

**Acceptance criteria**
1. Given I created a plan as a draft, when I tap "Ask budget", then each person in the group can enter their maximum budget.
2. Given people answered, when I open the budgets, then I see the lowest budget in the group and how many people answered, without names next to each amount.
3. Given nobody answered yet, when I open the budgets, then I see "No answers yet" and a "Remind" button.

**Notes and questions**
- Should the budgets stay anonymous, so that nobody feels embarrassed?

#### ORG-RIC-03 · Let my group propose and vote on activities

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-RIC-03-A`, `ORG-RIC-03-B`
- **Friction:** `F-ORG-RIC-03`

**Story**
As an Organizer,
I want everyone in my plan to propose and vote on activities,
so that we choose together and nobody blames me if an activity is not fun.

**Acceptance criteria**
1. Given I created a plan, when I tap "Open activity vote", then every member can add an activity and vote in the group chat.
2. Given members proposed activities, when I open the vote, then I see the activities ordered by number of votes and who proposed each one.
3. Given nobody proposed an activity yet, when I open the vote, then I see "No ideas yet" and a button to remind the group.

**Notes and questions**
- Who closes the vote: the Organizer, or does it close by itself on a date?

### Partner

#### PAR-RIC-01 · Get recommended by students who came

- **User:** Partner
- **Status:** Defined
- **Priority:** Should
- **Screen:** `PAR-RIC-01-A`, `PAR-RIC-01-B`
- **Friction:** `F-PAR-RIC-01`

**Story**
As a Partner,
I want students who came to my place to recommend it on Ci sto,
so that new students find me even if I am not first on search results, AI assistants or Booking.

**Acceptance criteria**
1. Given a group came to my place through Ci sto, when I open my business profile, then I see the recommendations students left.
2. Given I have recommendations, when I open my profile, then I see how many students recommend my place.
3. Given nobody recommended my place yet, when I open my profile, then I see "No recommendations yet" and a tip on how to get them.

**Notes and questions**
- Can a Partner answer a recommendation?

#### PAR-RIC-02 · Publish a group offer at a student price

- **User:** Partner
- **Status:** Defined
- **Priority:** Should
- **Screen:** `PAR-RIC-02-A`, `PAR-RIC-02-B`, `PAR-RIC-02-C`
- **Friction:** `F-PAR-RIC-02`

**Story**
As a Partner,
I want to publish an offer for student groups with a group price,
so that I can compete on price only when a whole group comes.

**Acceptance criteria**
1. Given I am logged in as a Partner, when I fill in the title, dates, price per person and the minimum group size, then I see a preview of the offer as students will see it.
2. Given my offer is ready, when I tap "Publish", then the offer shows in my list of active offers.
3. Given I did not set a minimum group size, when I tap "Publish", then I see "Add the minimum group size" and the offer is not published.

**Notes and questions**
- Who checks that the group price is really lower than the normal price?

#### PAR-RIC-03 · See how many students confirmed and paid

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-RIC-03-A`, `PAR-RIC-03-B`
- **Friction:** `F-PAR-RIC-03`

**Story**
As a Partner,
I want to see how many students in a group confirmed and paid,
so that I know the group will really come.

**Acceptance criteria**
1. Given a group booked my offer, when I open the booking, then I see the number of confirmed places and the number of paid places.
2. Given every place is paid, when I open the booking, then I see the badge "Group confirmed".
3. Given the group has fewer paid places than my minimum group size, when I open the booking, then I see "Waiting for payments".

**Notes and questions**
- Payments in the app are not defined yet. Who handles the money: Ci sto, the Organizer or the Partner?

## 4. Mockups

| Frame | Story | Image or link | Notes |
|---|---|---|---|
| `STU-RIC-01-A` | STU-RIC-01 | [STU-RIC-01-A.png](STU-RIC-01-A.png) | Local tips list, Cerchia tip first |
| `STU-RIC-01-B` | STU-RIC-01 | [STU-RIC-01-B.png](STU-RIC-01-B.png) | Empty state: no tips yet |
| `STU-RIC-02-A` | STU-RIC-02 | [STU-RIC-02-A.png](STU-RIC-02-A.png) | Trip page, total price above "Ci sto" |
| `STU-RIC-02-B` | STU-RIC-02 | [STU-RIC-02-B.png](STU-RIC-02-B.png) | Price details: included and not included |
| `STU-RIC-02-C` | STU-RIC-02 | [STU-RIC-02-C.png](STU-RIC-02-C.png) | Price to be confirmed |
| `STU-RIC-03-A` | STU-RIC-03 | [STU-RIC-03-A.png](STU-RIC-03-A.png) | Experience page with Cerchia review |
| `STU-RIC-03-B` | STU-RIC-03 | [STU-RIC-03-B.png](STU-RIC-03-B.png) | Request sent |
| `STU-RIC-03-C` | STU-RIC-03 | [STU-RIC-03-C.png](STU-RIC-03-C.png) | New on Ci sto, no reviews |
| `STU-RIC-04-A` | STU-RIC-04 | [STU-RIC-04-A.png](STU-RIC-04-A.png) | Add people from the trip to the Cerchia |

| `ORG-RIC-01-A` | ORG-RIC-01 | [ORG-RIC-01-A.png](ORG-RIC-01-A.png) | Lists "In", "Not going", "No answer yet", with "Remind" and "Reminder sent" |
| `ORG-RIC-01-B` | ORG-RIC-01 | [ORG-RIC-01-B.png](ORG-RIC-01-B.png) | Invite friends from the Cerchia |
| `ORG-RIC-02-A` | ORG-RIC-02 | [ORG-RIC-02-A.png](ORG-RIC-02-A.png) | Lowest budget and anonymous answers |
| `ORG-RIC-02-B` | ORG-RIC-02 | [ORG-RIC-02-B.png](ORG-RIC-02-B.png) | A group member enters their budget |
| `ORG-RIC-02-C` | ORG-RIC-02 | [ORG-RIC-02-C.png](ORG-RIC-02-C.png) | Empty state: no answers yet |
| `ORG-RIC-03-A` | ORG-RIC-03 | [ORG-RIC-03-A.png](ORG-RIC-03-A.png) | Activities ordered by votes, with who proposed them |
| `ORG-RIC-03-B` | ORG-RIC-03 | [ORG-RIC-03-B.png](ORG-RIC-03-B.png) | Vote open, no ideas yet |
| `PAR-RIC-01-A` | PAR-RIC-01 | [PAR-RIC-01-A.png](PAR-RIC-01-A.png) | Profile with number of recommendations |
| `PAR-RIC-01-B` | PAR-RIC-01 | [PAR-RIC-01-B.png](PAR-RIC-01-B.png) | Empty state: no recommendations yet |
| `PAR-RIC-02-A` | PAR-RIC-02 | [PAR-RIC-02-A.png](PAR-RIC-02-A.png) | Offer form, missing group size |
| `PAR-RIC-02-B` | PAR-RIC-02 | [PAR-RIC-02-B.png](PAR-RIC-02-B.png) | Preview as students see it |
| `PAR-RIC-02-C` | PAR-RIC-02 | [PAR-RIC-02-C.png](PAR-RIC-02-C.png) | Active offers with the new offer |
| `PAR-RIC-03-A` | PAR-RIC-03 | [PAR-RIC-03-A.png](PAR-RIC-03-A.png) | All places paid: "Group confirmed" |
| `PAR-RIC-03-B` | PAR-RIC-03 | [PAR-RIC-03-B.png](PAR-RIC-03-B.png) | "Waiting for payments" |

All names, places and prices in the frames are invented examples.

Not drawn: `STU-RIC-04` criterion 3 (the message does not show when everybody is already in the Cerchia), because it is the absence of a screen.

New in the frames, not in the design system: the Organizer and Partner frames use a vote bar (lime on surface-2) and a stat card (white card with a big number). The form error uses a Notice and a 2px ink border, because the design system has no error colour.

- **Figma file:** https://www.figma.com/design/38LjMSzpkyv76I3WK9DIMk (early Student drafts and components; the PNG files in this folder are the final frames)
- **Other files (videos, renders, PDFs):** Presentation for 3 December (PDF): https://drive.google.com/file/d/1Np2w4j9vavN4433Ou_kQFffoRlG5EYkx/view?usp=sharing

## 5. Open questions

- Is Ci sto for Polimi students only, or for students from all universities in Milan? (who should answer: team)
- The Organizer is any Student who creates a plan. Does it make sense that anybody can post a plan on Ci sto? Or should an Organizer be a verified person, for example someone working with Ci sto or a guide, whose plans the team checks and approves before they go live, and whom Students can message before they join, like on Airbnb? If so, how is an Organizer different from a Partner? (who should answer: Max and team)
- Who is the person in charge during a trip, like the animators on organised student trips? Is it always the Organizer? (who should answer: team)
- Who handles the money for trips and offers: Ci sto, the Organizer or the Partner? (who should answer: team)
- The design system has no error colour and no Partner tab bar. Which should we use for form errors and for Partner screens? (who should answer: Max)

## 6. Dependencies

- `STU-RIC-02` and `PAR-RIC-03` need a team decision on prices and payments in the app.
- `STU-RIC-03` and `PAR-RIC-01` need real Partners. Panto and Eterna are possible partners, not confirmed.
- `ORG-RIC-01` needs the Cerchia and invitations to work in the prototype.
