# Deliverable: Elena

| | |
|---|---|
| **Author** | Elena |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-12-03 |
| **Type** | User stories and mockups |

## 1. Role or flow

- **Student:** find plans, plan page, profile, Cerchia. Main idea: help a Student live a city like a local and find people with the same interests, not only tourist plans and classmates.
- **Organizer:** create and manage a plan, chat. Main idea: one place where Organizers agree on the program and keep all trip information for the group.
- **Partner:** offers and group bookings. Main idea: student groups fill quiet weekdays, and the Partner knows the numbers before the day.
- **Brand:** a proposal for a younger, more colourful brand, on its own Figma page. Not part of the design system.
- **New ideas:** plans in a language I want to practise (`STU-ELE-04`), group votes on the program (`ORG-ELE-01`), shared list of saved places (`ORG-ELE-03`), group bookings for Partners (`PAR-ELE-02`).

## 2. Problem definition

### Student

- **Context:** Milan and short trips with groups of international students. Ideas for things to do come from TikTok and the internet. Some trips are run by organised groups with a set program.
- **Profile:** A master's student who moved to Milan. Wants to meet international people and do what locals do, not the usual tourist things. Finds ideas on TikTok and the internet.
- **Job:** When I have free time or travel to a new city, I want to find local things to do with people I like, so I can live the place like a local and build my own group.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-STU-ELE-01` | During | In Prague we wanted to do what locals do, not the usual guidebook things, but it was hard to find. We look on TikTok, and the internet is even less up to date. | Pull | Observed |
| `F-STU-ELE-02` | During | We joined a group trip with a set program, but it was too touristy, so once there we left it and did our own thing. | Push | Observed |
| `F-STU-ELE-03` | Before | I moved to Milan to meet international people I can learn from. Outside an international master's, I would not know where to find them. | Pull | Assumption |
| `F-STU-ELE-04` | Before | A friend who moved to Milan finds no one with her interests in her class, so she often goes back to her home town instead of building a group here. | Habit | Observed (a friend) |

- **Point of view:** A Student who is new in a city needs to find local plans and people with the same interests, because the sources they use today show tourist things and their class does not always give them a group.
- **How might we:**
  - How might we help a Student find what locals do in a new city?
  - How might we help a Student find people with the same interests outside their class?

### Organizer

- **Context:** A group trip planned by several students, like our Prague trip. The itinerary is a PDF, places are in a shared Google Maps list and the group talks in a WhatsApp group.
- **Profile:** A student who plans a trip for a group, sometimes together with other Organizers. Uses PDFs, Google Maps lists and WhatsApp. Wants the group to agree quickly and to have all the information.
- **Job:** When I plan a trip for a group, I want to agree on the program and share all the information in one place, so I can spend less time coordinating and the group enjoys the trip.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-ORG-ELE-01` | Before | We were several Organizers with different opinions, and it was hard to agree. We had no good place to collect everyone's ideas. | Push | Observed |
| `F-ORG-ELE-02` | Before | We shared the itinerary as a PDF: a fixed file that the group cannot change or react to. | Habit | Observed |
| `F-ORG-ELE-03` | During | The trip information was spread over a PDF, a shared Google Maps list and yet another WhatsApp group. | Push | Observed |

- **Point of view:** An Organizer needs one shared place to agree on the plan and share it, because today ideas and information are split across files and chats.
- **How might we:**
  - How might we help several Organizers agree on a program?
  - How might we keep all the trip information together for the group?

### Partner

- **Context:** Hostels and restaurants in student cities. Restaurants are full at weekends and quieter on weekdays. Hostels like big groups of students.
- **Profile:** The owner of a hostel or a restaurant. Plans staff, food and cleaning in advance. Wants customers they can count on, and groups that bring life to the place.
- **Job:** When I plan my week, I want to know in advance which groups will come, so I can organise staff and resources and fill my empty places.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-PAR-ELE-01` | Before | We never know in advance if our rooms will be full, so it is hard to plan staff, cleaning and costs. | Push | Observed |
| `F-PAR-ELE-02` | Before | Big international student groups bring life to the hostel and fill several rooms at once, but we do not know how to reach them. | Pull | Assumption |
| `F-PAR-ELE-03` | Before | Our restaurant is full at weekends, but on weekdays many tables stay empty. | Push | Observed |
| `F-PAR-ELE-04` | Before | On weekdays we do not know before the evening how much food and staff we need, or how much we will earn. | Push | Observed |

- **Point of view:** A Partner needs a way to reach student groups in advance, because empty weekdays and unknown numbers make it hard to plan staff and costs.
- **How might we:**
  - How might we help a Partner fill quiet weekdays with student groups?
  - How might we let a Partner know a group's size before the day?

## 3. User stories

### Student

#### STU-ELE-01 · Find what locals recommend in a city

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-ELE-01-A`, `STU-ELE-01-B`, `STU-ELE-01-C`
- **Friction:** `F-STU-ELE-01`

**Story**
As a Student,
I want to see places and things to do that locals recommend in the city of my trip,
so that I can live the city like a local and not only see tourist spots.

**Acceptance criteria**
1. Given I joined a trip to Amsterdam, when I open the trip, then I see a section "Tips from locals" with places and the name of the person who recommends each one.
2. Given I see a tip, when I tap it, then I see why the local recommends it and where it is.
3. Given nobody recommended places in this city yet, when I open the section, then I see "No tips from locals yet".

**Notes and questions**
- Who counts as a "local"? Someone who lives in the city, or someone who went there before?

#### STU-ELE-02 · Check the program before I join a trip

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** `STU-ELE-02-A`, `STU-ELE-02-B`, `STU-ELE-02-C`
- **Friction:** `F-STU-ELE-02`

**Story**
As a Student,
I want to see the full program of a trip before I tap "Ci sto",
so that I join only trips with activities I like.

**Acceptance criteria**
1. Given I open a trip, when I look at the plan page, then I see the program day by day, with each activity and its time.
2. Given I read the program, when I tap "Ci sto", then I see "Request sent".
3. Given the Organizer has not added the program yet, when I open the trip, then I see "Program coming soon".

**Notes and questions**
- None

#### STU-ELE-03 · Find people with my interests

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-ELE-03-A`, `STU-ELE-03-B`, `STU-ELE-03-C`
- **Friction:** `F-STU-ELE-04`

**Story**
As a Student,
I want to see plans that people with my interests have joined,
so that I can meet people I have something in common with, outside my class.

**Acceptance criteria**
1. Given I added my interests to my profile, when I open the plans feed, then plans joined by people with the same interests show a label with the shared interest.
2. Given I open one of these plans, when I look at who joined, then I see which interests we share.
3. Given I have not added any interests, when I open the feed, then I see a notice that asks me to add my interests.

**Notes and questions**
- None

#### STU-ELE-04 · Find plans in a language I want to practise

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** `STU-ELE-04-A`, `STU-ELE-04-B`, `STU-ELE-04-C`
- **Friction:** `F-STU-ELE-03`

**Story**
As a Student,
I want to find plans where people speak a language I want to practise,
so that I meet international people and learn something from them.

**Acceptance criteria**
1. Given I am on the plans feed, when I choose the language filter "Spanish", then I see only plans where the group speaks Spanish.
2. Given I open one of these plans, when I look at the plan page, then I see the languages the group speaks.
3. Given no plan matches the language, when I apply the filter, then I see "No plans in Spanish yet" and a button to remove the filter.

**Notes and questions**
- Who sets the language of a plan: the Organizer, or the profiles of the people who joined?

### Organizer

#### ORG-ELE-01 · Let the group vote on the program

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-ELE-01-A`, `ORG-ELE-01-B`
- **Friction:** `F-ORG-ELE-01`

**Story**
As an Organizer,
I want to propose activities and let the other Organizers and the group vote on them,
so that we agree on the program quickly and everyone feels heard.

**Acceptance criteria**
1. Given I manage a trip, when I add an activity as a proposal, then the other Organizers and the people who joined can vote on it.
2. Given people voted, when I open the proposals, then I see the number of votes for each activity.
3. Given an activity has the most votes, when I tap "Add to program", then it moves into the program.
4. Given nobody voted yet, when I open the proposals, then I see "No votes yet".

**Notes and questions**
- Can every person who joined propose activities, or only the Organizers?

#### ORG-ELE-02 · Keep the program up to date in the app

- **User:** Organizer
- **Status:** Defined
- **Priority:** Must
- **Screen:** `ORG-ELE-02-A`, `ORG-ELE-02-B`, `ORG-ELE-02-C`
- **Friction:** `F-ORG-ELE-02`

**Story**
As an Organizer,
I want to write and change the trip program inside the app,
so that the group always sees the latest version and I do not send a new PDF.

**Acceptance criteria**
1. Given I manage a trip, when I add an activity with a day, a time and a place, then it shows in the program.
2. Given I change the time of an activity, when I save, then people who joined see "Program updated" on the trip.
3. Given I add an activity without a day, when I save, then the app asks me for the day.

**Notes and questions**
- None

#### ORG-ELE-03 · Share a list of places with the group

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-ELE-03-A`, `ORG-ELE-03-B`
- **Friction:** `F-ORG-ELE-03`

**Story**
As an Organizer,
I want to save the trip's places in one list that the group can see on a map,
so that nobody has to look for the places in another app.

**Acceptance criteria**
1. Given I manage a trip, when I add a place to the trip list, then people who joined see it in the list and on the map.
2. Given a person who joined opens a place, when they tap "Directions", then the phone's map app opens with the place.
3. Given the list is empty, when a person opens it, then they see "No places yet".

**Notes and questions**
- Can we import a list that already exists in Google Maps?

#### ORG-ELE-04 · Talk to the group in the plan chat

- **User:** Organizer
- **Status:** Defined
- **Priority:** Must
- **Screen:** `ORG-ELE-04-A`
- **Friction:** `F-ORG-ELE-03`

**Story**
As an Organizer,
I want to talk to everyone who joined in the chat of the plan,
so that I do not need to create another WhatsApp group.

**Acceptance criteria**
1. Given a person's request is accepted, when they open the trip, then they are in the plan chat.
2. Given I write a message in the plan chat, when I send it, then everyone who joined sees it.
3. Given a person leaves the trip, when they open the app, then they no longer see the plan chat.

**Notes and questions**
- None

### Partner

#### PAR-ELE-01 · Publish a weekday offer for student groups

- **User:** Partner
- **Status:** Defined
- **Priority:** Should
- **Screen:** `PAR-ELE-01-A`, `PAR-ELE-01-B`, `PAR-ELE-01-C`
- **Friction:** `F-PAR-ELE-03`

**Story**
As a Partner,
I want to publish an offer for student groups on the days I choose,
so that I fill my empty tables on weekdays.

**Acceptance criteria**
1. Given I am logged in as a Partner, when I create an offer and choose the days, a minimum group size and a discount, then I see a preview as students will see it.
2. Given my offer is ready, when I tap "Publish", then it shows in my list of active offers.
3. Given I did not choose any day, when I tap "Publish", then I see "Choose the days of your offer" and the offer is not published.

**Notes and questions**
- What discount and minimum group size make sense for a restaurant? To check with Partners.

#### PAR-ELE-02 · Receive group bookings before the day

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** `PAR-ELE-02-A`, `PAR-ELE-02-B`
- **Friction:** `F-PAR-ELE-01`, `F-PAR-ELE-04`

**Story**
As a Partner,
I want to receive bookings from student groups with the date and the number of people,
so that I can plan staff, food and rooms and know what I will earn.

**Acceptance criteria**
1. Given an Organizer books my offer for a group, when I open my bookings, then I see the date, the time and the number of people.
2. Given I see a booking, when I tap "Confirm", then the Organizer sees it as confirmed.
3. Given the group size changes, when the Organizer updates it, then I see the new number on the booking.
4. Given I have no bookings, when I open my bookings, then I see "No bookings yet".

**Notes and questions**
- Until when can a group change its number of people?

#### PAR-ELE-03 · Show my place to international student groups

- **User:** Partner
- **Status:** Defined
- **Priority:** Could
- **Screen:** `PAR-ELE-03-A`, `PAR-ELE-03-B`
- **Friction:** `F-PAR-ELE-02`

**Story**
As a Partner,
I want a business profile that shows students what my place is like and who it is for,
so that big international groups choose my place.

**Acceptance criteria**
1. Given I am logged in as a Partner, when I fill in my business profile with photos, a description and the group sizes I can host, then students see it on my page.
2. Given a Student opens my page, when they scroll, then they see my active offers.
3. Given I have no photos yet, when I save my profile, then I see a notice that asks me to add at least one photo.

**Notes and questions**
- None

## 4. Mockups

Final frames, 390 × 844 px, with the colours, type and components of `docs/design-system.md`. All names, places and numbers in the frames are invented examples.

| Frame | Story | Image or link | Notes |
|---|---|---|---|
| `STU-ELE-01-A` | STU-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-3) | AC1 |
| `STU-ELE-01-B` | STU-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-62) | AC2 |
| `STU-ELE-01-C` | STU-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-100) | AC3, empty state |
| `STU-ELE-02-A` | STU-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-149) | AC1 |
| `STU-ELE-02-B` | STU-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-196) | AC2, request sent |
| `STU-ELE-02-C` | STU-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-243) | AC3, no program yet |
| `STU-ELE-03-A` | STU-ELE-03 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-284) | AC1 |
| `STU-ELE-03-B` | STU-ELE-03 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-331) | AC2 |
| `STU-ELE-03-C` | STU-ELE-03 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-375) | AC3, no interests yet |
| `STU-ELE-04-A` | STU-ELE-04 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-423) | AC1 |
| `STU-ELE-04-B` | STU-ELE-04 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-470) | AC2 |
| `STU-ELE-04-C` | STU-ELE-04 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-512) | AC3, empty state |
| `ORG-ELE-01-A` | ORG-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-162) | AC1, AC2, AC3 |
| `ORG-ELE-01-B` | ORG-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-203) | AC4, no votes yet |
| `ORG-ELE-02-A` | ORG-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-238) | AC1 |
| `ORG-ELE-02-B` | ORG-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-291) | AC3, missing day |
| `ORG-ELE-02-C` | ORG-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-330) | AC2, what people who joined see |
| `ORG-ELE-03-A` | ORG-ELE-03 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-373) | AC1, AC2 |
| `ORG-ELE-03-B` | ORG-ELE-03 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-419) | AC3, empty state |
| `ORG-ELE-04-A` | ORG-ELE-04 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-453) | AC2; AC1 and AC3 are about who is in the chat |
| `PAR-ELE-01-A` | PAR-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-486) | AC3, missing days |
| `PAR-ELE-01-B` | PAR-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-533) | AC1, preview |
| `PAR-ELE-01-C` | PAR-ELE-01 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-561) | AC2, active offers |
| `PAR-ELE-02-A` | PAR-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-595) | AC1, AC2, AC3 |
| `PAR-ELE-02-B` | PAR-ELE-02 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-653) | AC4, empty state |
| `PAR-ELE-03-A` | PAR-ELE-03 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-677) | AC1, AC2 |
| `PAR-ELE-03-B` | PAR-ELE-03 | [Figma](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-721) | AC3, no photo yet |

- **Figma file:** https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU (page "Mockups"; page "Read me + components" has the colour variables and shared components)
- **Other files (videos, renders, PDFs):** None
- **Brand proposal (not approved):** page "Brand proposal" in the same Figma file: a new palette (cobalt, cherry, soft pink, sand), the logo with one stroke weight, a set of stickers, the "Ci sto" animation where the C closes into OK (the hand turns a little and the fingers bend, they do not make a perfect circle), type, and the Student screens redrawn in the new brand. It does not change the design system. Max and the team decide.

## 5. Open questions

- Who counts as a "local" in recommendations? (who should answer: team)
- Who sets the language of a plan? (who should answer: team)
- Can every person who joined propose activities, or only the Organizers? (who should answer: team)
- Can we import an existing Google Maps list? (who should answer: Max)
- What discount and minimum group size work for restaurants and hostels? (who should answer: partner)
- Until when can a group change its booking? (who should answer: partner)
- Which tabs does the app have? My frames propose Plans, Cerchia, Chats and Profile for Students, and Offers, Bookings and Profile for Partners. (who should answer: team)
- The design system has no error colour. My frames show errors in a blue-tint notice. Do we need an error colour? (who should answer: Max)
- Do we want the brand proposal on the "Brand proposal" page: new palette, logo with one stroke weight, stickers and the OK animation? (who should answer: Max and team)
- Can we use the font "Obo Star"? It is not in Figma, and nobody has checked its licence. (who should answer: Max)

## 6. Dependencies

- Partner interviews (week 3 of the 12-week plan) to check `F-PAR-ELE-02` and the offer details.
- Student survey (week 8) to check `F-STU-ELE-03`.
- A team decision on which stories go into the prototype (week 2).
- A decision from Max on the brand proposal before any mockup uses it.
