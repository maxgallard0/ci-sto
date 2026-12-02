# Deliverable: Melis

| | |
|---|---|
| **Author** | Melis |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-12-02 |
| **Type** | User stories and mockups |

## 1. Role or flow

My main idea: a trip in Ci sto should feel ready-made and trusted. Students join plans that are already well planned, Organizers plan with real tips from people who have been there, and Partners can trust student groups and see them come back. Based on our Amsterdam trip (5–8 December, tentative).

- **Student:** find a group going to a place I want to visit, see the full plan before I join, and get trusted tips on where to eat and dance.
- **Organizer:** ask my Cerchia for tips, plan places that fit the whole group, and add real photos and videos to the places in the plan.
- **Partner:** know that a student group is real and will pay, make offers for groups, and bring students back after the trip.
- **New ideas:** ask my Cerchia for tips about a city; group interests summary for the Organizer; photos and videos on places in a plan; deposit confirmation for Partners; returning-student offers.

## 2. Problem definition

### Student

- **Context:** Milan, during a master's degree. Free weekends and short trips to other cities, like Amsterdam. Plans start in group chats and on social media.
- **Profile:** A university student in Milan who wants to travel and see new cities on a student budget. Has wanted to go on trips but does not know how to plan them, who to go with, or where to stay, eat and go out.
- **Job:** When I have a free weekend, I want to go on a well-planned trip with the right people, so I can enjoy a new city without stress and without spending too much.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-STU-MEL-01` | Before | I have wanted to go on a trip for a long time, but I never knew how to plan and arrange it. | Pull | Observed |
| `F-STU-MEL-02` | Before | I don't know who the right people are to travel with. | Anxiety | Observed |
| `F-STU-MEL-03` | Before | I don't know where exactly to eat and dance in a new city. | Pull | Observed |
| `F-STU-MEL-04` | Before | I can't find a good place to stay that I can afford. | Push | Observed |
| `F-STU-MEL-05` | During | On my trip to Prague the organizer group planned it badly, so I had to plan everything myself with Google Maps, and not all of it was accurate. | Push | Observed |

- **Point of view:** A Student who wants to travel needs an easy way to plan a trip with the right people and trusted local tips, because not knowing how, with whom and where stops them from going at all.
- **How might we:**
  - How might we help a Student find the right people to travel with?
  - How might we make planning a trip feel easy for a Student who has never organised one?
  - How might we help a Student find trusted places to stay, eat and dance in a new city?

### Organizer

- **Context:** Milan, during a master's degree. A student plans a weekend trip to another city, like Amsterdam, for a group of classmates and friends.
- **Profile:** A student who organises trips and nights out for friends. Plans with Google Maps, Google reviews and tips from friends who have been there before. Wants everyone in the group to have a good time.
- **Job:** When I organise a trip for a group, I want to find places and activities that fit everyone's style, so I can give the group a good time without planning everything alone.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-ORG-MEL-01` | Before | Even when a place has 10,000 reviews on Google, they are not always accurate and not for my friends' style. I need real advice from people I trust. | Push | Observed |
| `F-ORG-MEL-02` | Before | To plan Rome, I counted on friends who went there before, because I had no other source I trust. | Habit | Observed |
| `F-ORG-MEL-03` | Before | With a big group, it is hard to find shared interests and places that everyone enjoys, especially when I don't know the city. | Anxiety | Assumption |
| `F-ORG-MEL-04` | Before | Written comments are not enough. I need to see something real, like photos or videos from people who were there. | Pull | Observed |

- **Point of view:** An Organizer needs trusted, personal tips that fit the group, because online reviews are not reliable for their style, and with a big group it is hard to please everyone.
- **How might we:**
  - How might we help an Organizer get trusted tips from people who have been there before?
  - How might we help an Organizer find places that fit the whole group's interests?

### Partner

- **Context:** A hostel, bar or restaurant in a city that students visit, like Amsterdam. Groups of students from other cities, like Milan, come for weekend trips.
- **Profile:** A small local business that wants more customers. Not sure that student groups are worth the effort or the risk.
- **Job:** When a student group wants to come, I want to know they will really come and pay, so I can earn from them and turn them into regular customers.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-PAR-MEL-01` | Before | I don't know if a student group will really pay their part. | Anxiety | Assumption |
| `F-PAR-MEL-02` | Before | I'm not sure I will really earn from a student group, or if they will even come. | Anxiety | Assumption |
| `F-PAR-MEL-03` | After | After a student group leaves, I want them to come back, so that I build a real customer base, but I have no way to make that happen. | Pull | Assumption |

- **Point of view:** A Partner needs to trust that a student group is real and will pay, and a way to bring students back, because the risk of losing money and one-time visits makes student groups look not worth it.
- **How might we:**
  - How might we help a Partner trust that a student group will come and pay?
  - How might we help a Partner turn a one-time student group into returning customers?

## 3. User stories

### Student

#### STU-MEL-01 · Join a trip that is already planned

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** `STU-MEL-01`
- **Friction:** `F-STU-MEL-01`

**Story**
As a Student,
I want to join a trip that an Organizer has already planned,
so that I can go on trips I could not plan on my own.

**Acceptance criteria**
1. Given I open a trip, when the page loads, then I see the dates and the price.
2. Given I open a trip, when I scroll, then I see the places in the plan: where we stay, eat and go out.
3. Given other people joined the trip, when I open it, then I see who is going.
4. Given I want to join, when I tap "Ci sto", then I see "Request sent".

**Notes and questions**
- Is the price the full price, or only part of it (for example, without food)?

#### STU-MEL-02 · Find a group going to a place I want to visit

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** `STU-MEL-02`
- **Friction:** `F-STU-MEL-02`

**Story**
As a Student,
I want to find a group that is going to a place I dream of visiting,
so that I can go there with the right people instead of alone or not at all.

**Acceptance criteria**
1. Given I want to visit a city, when I filter the plans feed by that city, then I see the trips going there.
2. Given I open a trip, when people from my Cerchia are going, then I see their names first.
3. Given nobody from my Cerchia is going, when I open the trip, then I see the Organizer and the people who joined, with their interests.

**Notes and questions**
- None

#### STU-MEL-03 · See trusted tips on where to eat and dance

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-MEL-03`
- **Friction:** `F-STU-MEL-03`

**Story**
As a Student,
I want to see where people I trust ate and went dancing in a city,
so that I can go to places that fit my style instead of guessing from online reviews.

**Acceptance criteria**
1. Given I open a trip to a city, when I go to its tips, then I see places to eat and go out recommended by people in my Cerchia.
2. Given a person recommends a place, when I open it, then I see their name, a short comment and a photo.
3. Given nobody in my Cerchia has been there, when I open the tips, then I see recommendations from locals, if there are any.

**Notes and questions**
- Can people add short videos too, or only photos? That could be a New idea.

### Organizer

#### ORG-MEL-01 · Ask my Cerchia for tips about a city

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-MEL-01`
- **Friction:** `F-ORG-MEL-02`

**Story**
As an Organizer,
I want to ask the people in my Cerchia who have been to a city for their tips,
so that I can plan with real advice instead of only Google reviews.

**Acceptance criteria**
1. Given I create a trip to a city, when I tap "Ask for tips", then the people in my Cerchia who have been there get my question.
2. Given a person answers, when I open my trip, then I see their tip with their name.
3. Given nobody in my Cerchia has been there, when I tap "Ask for tips", then the app tells me and shows tips from locals, if there are any.

**Notes and questions**
- How does the app know who has been to a city: from past trips in Ci sto, or because people say so?

#### ORG-MEL-02 · See the interests of the people who joined

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-MEL-02`
- **Friction:** `F-ORG-MEL-03`

**Story**
As an Organizer,
I want to see the shared interests of the people who joined my trip,
so that I can choose places that everyone in a big group enjoys.

**Acceptance criteria**
1. Given people joined my trip, when I open "Group interests", then I see the interests from their profiles, with the most common first.
2. Given I add a place to the plan, when it matches a shared interest, then I see how many people in the group share it.
3. Given nobody has added interests to their profile, when I open "Group interests", then I see a message that asks them to add some.

**Notes and questions**
- Do people want the Organizer to see their interests?

#### ORG-MEL-03 · Add real photos and videos to the places in my plan

- **User:** Organizer
- **Status:** New idea
- **Priority:** Could
- **Screen:** `ORG-MEL-03`
- **Friction:** `F-ORG-MEL-04`

**Story**
As an Organizer,
I want to add photos and short videos from people who were there to each place in my plan,
so that the group can see the places for real and not only read comments.

**Acceptance criteria**
1. Given I add a place to my plan, when I tap "Add photo or video", then I can upload one from my phone.
2. Given a place has photos or videos, when a Student opens the plan, then they see them on the place.
3. Given a photo or video shows other people, when I upload it, then the app reminds me to ask them first.

**Notes and questions**
- Can trip videos made for Instagram be reused here?

### Partner

#### PAR-MEL-01 · Know that a student group has paid a deposit

- **User:** Partner
- **Status:** New idea
- **Priority:** Must
- **Screen:** `PAR-MEL-01`
- **Friction:** `F-PAR-MEL-01`

**Story**
As a Partner,
I want to see that a student group has paid a deposit before I confirm their booking,
so that I do not lose money if they do not pay.

**Acceptance criteria**
1. Given a group asks to book with me, when I open the request, then I see how many people are in the group and how much deposit is paid.
2. Given the full deposit is paid, when I open the request, then I can confirm the booking.
3. Given the deposit is not paid yet, when I open the request, then I see "Waiting for deposit" and I cannot confirm.

**Notes and questions**
- Does Ci sto handle payments, or does the group pay the Partner directly?

#### PAR-MEL-02 · Make an offer for a student group and see who joins

- **User:** Partner
- **Status:** Defined
- **Priority:** Must
- **Screen:** `PAR-MEL-02`
- **Friction:** `F-PAR-MEL-02`

**Story**
As a Partner,
I want to make an offer for a student trip and see how many students join it,
so that I know if the group is worth it before they come.

**Acceptance criteria**
1. Given I have a business profile, when I create an offer for a trip, then Students see it on the trip page.
2. Given Students join the trip, when I open my offer, then I see how many people joined.
3. Given the trip has fewer people than my minimum, when I open my offer, then I see that the minimum is not reached.

**Notes and questions**
- Can a Partner set a minimum number of people? That part could be a New idea.

#### PAR-MEL-03 · Invite students to come back

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-MEL-03`
- **Friction:** `F-PAR-MEL-03`

**Story**
As a Partner,
I want to send an offer to students who already came,
so that they come back and I build a regular customer base.

**Acceptance criteria**
1. Given a group's trip with me is over, when I open the trip, then I can send a "Come back" offer to the students who came.
2. Given a Student gets my offer, when they open it, then they see the offer, the dates it is valid and my business profile.
3. Given a Student does not want offers, when they turn them off, then I cannot send them more.

**Notes and questions**
- How often can a Partner send offers before it feels like spam?

## 4. Mockups

| Frame | Story | Image or link | Notes |
|---|---|---|---|
| `STU-MEL-01` | STU-MEL-01 | To draw | Trip page: dates, price, places, who is going, "Ci sto" button |
| `STU-MEL-02` | STU-MEL-02 | To draw | Plans feed filtered by city, Cerchia names first |
| `STU-MEL-03` | STU-MEL-03 | To draw | City tips: eat and go out, from the Cerchia, with photo |
| `ORG-MEL-01` | ORG-MEL-01 | To draw | "Ask for tips" on a trip, answers with names |
| `ORG-MEL-02` | ORG-MEL-02 | To draw | Group interests, most common first |
| `ORG-MEL-03` | ORG-MEL-03 | To draw | Place in the plan with photos and videos |
| `PAR-MEL-01` | PAR-MEL-01 | To draw | Booking request with group size and deposit status |
| `PAR-MEL-02` | PAR-MEL-02 | To draw | Partner offer with number of students joined |
| `PAR-MEL-03` | PAR-MEL-03 | To draw | "Come back" offer to past students |

- **Figma file:** None yet.
- **Other files (videos, renders, PDFs):** None.

## 5. Open questions

- Is the trip price the full price, or only part of it? (who should answer: Max / team)
- Does Ci sto handle payments and deposits, or do groups pay Partners directly? (who should answer: Max / team)
- How does the app know who has been to a city? (who should answer: team)
- Do Students agree that the Organizer sees their interests? (who should answer: team, checked on the Amsterdam trip)
- Can Partners set a minimum group size? (who should answer: partner)
- How many offers can a Partner send before it feels like spam? (who should answer: partner)
- Will a Partner in Amsterdam work with us for the trip? (who should answer: Max)

## 6. Dependencies

- A team decision on payments and deposits (PAR-MEL-01).
- Partners in Amsterdam to test the Partner stories; none are confirmed yet.
- Teammates who have been to Amsterdam, to test tips from the Cerchia (STU-MEL-03, ORG-MEL-01).
- Photos and short videos from our trips, with the agreement of the people in them (ORG-MEL-03).
