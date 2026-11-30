# Deliverable: Camilla

| | |
|---|---|
| **Author** | Camilla |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-12-02 |
| **Type** | User stories and mockups |

## 1. Role or flow

- **Student:** Decide whether to join a trip: see the full cost, the travel style of the other people and the deadline to confirm. Main idea: know before you say "Ci sto", so nobody drops out at the last minute.
- **Organizer:** Plan a trip together with the group: a confirmation deadline, shared booking tasks and a shared itinerary with parallel plans. Main idea: the Organizer does not carry the trip alone.
- **Partner:** Reach student groups inside Ci sto: recommendations from their Cerchia, stops in night routes and packages with other places. Main idea: be found and trusted where students plan.
- **New ideas:** cost details of a trip, travel style on the profile, confirmation deadline with countdown and reminders, shared booking tasks, shared itinerary with parallel plans, night routes by area, packages between Partners.

## 2. Problem definition

### Student

- **Context:** A short summer trip with a friend, planned at the last minute. At first the group was three people, but one friend dropped out.
- **Profile:** A master's student in Milan who travels with one or two friends. Finds places and nights out on Instagram and books on booking and ticket apps. Wants to travel with people who share the same way of travelling.
- **Job:** When I plan a trip with friends, I want to know who is really coming and what it will cost, so I can enjoy the trip with people who travel like me.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-STU-CAMD-01` | Before | A friend dropped out at the last minute because she did not know how much the nights out would cost. | Anxiety | Observed |
| `F-STU-CAMD-02` | Before | I enjoy a trip only with people who travel like me: they adapt, complain little and laugh at problems. But I only find out how someone travels once we are there. | Anxiety | Observed |
| `F-STU-CAMD-03` | Before | We planned everything at the last minute, in a rush, and I was afraid the trip would not happen. | Push | Observed |

- **Point of view:** A Student needs to know the real cost of a trip and how the others like to travel before joining, because money surprises make people drop out and a trip works only with people who share the same mindset.
- **How might we:** How might we help a Student see the real cost and the travel style of a group before they tap "Ci sto"?

### Organizer

- **Context:** Two friends organise a short trip together and split the work: one books the stays, the other books a stay and the nights out.
- **Profile:** A student who shares the organising with a friend. Uses booking sites, ticket apps, a WhatsApp group for plans and Tricount for expenses. Wants to book on time without wasting money on people who drop out.
- **Job:** When I organise a trip with friends, I want to know who is really coming and keep plans and money in order, so I can book on time and share the work fairly.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-ORG-CAMD-01` | Before | We expected one friend to drop out, so we waited to book until we knew who was really coming. In the end we booked everything at the last minute. | Anxiety | Observed |
| `F-ORG-CAMD-02` | Before | We split the work: my friend booked the stays, I booked one stay and the nights out. Nothing showed who was doing what. | Habit | Assumption |
| `F-ORG-CAMD-03` | Before | Plans lived in a WhatsApp group (booking links and nights out) and money lived in Tricount, so we kept switching between apps. | Habit | Observed |

- **Point of view:** An Organizer needs to know early who is really coming and to keep plans and money in one place, because doubts push bookings to the last minute and information gets lost between apps.
- **How might we:**
  - How might we help an Organizer know who is really in, so they can book on time?
  - How might we keep a group's plans, tasks and expenses in one place?

### Partner

- **Context:** A club or event team in a holiday destination that sells nights out to young tourists, including student groups.
- **Profile:** A venue or event team that promotes its nights on Instagram and sells single tickets and packages (pre-party + party) on its own site and on ticket apps. Wants to fill its nights with groups who pay.
- **Job:** When student groups look for a night out, I want them to find and trust my offer, so I can sell to them directly and fill my nights.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-PAR-CAMD-01` | Before | Students find my nights on Instagram but buy tickets on other ticket apps, so I do not know who they are or how they found me. | Anxiety | Assumption |
| `F-PAR-CAMD-02` | Before | I sell single tickets and packages (pre-party + party) on different apps, and students compare them all before they buy. I may lose them to another venue. | Push | Assumption |
| `F-PAR-CAMD-03` | Before | Students choose by price and by who sells the ticket. If they do not trust the seller, they buy somewhere else. | Anxiety | Assumption |

- **Point of view:** A Partner needs to reach student groups directly and be trusted as the seller, because students find them on Instagram but buy wherever the price and the seller feel right.
- **How might we:** How might we help a Partner sell directly to student groups and earn their trust?

## 3. User stories

### Student

#### STU-CAMD-01 · See the full cost of a trip before joining

- **User:** Student
- **Status:** New idea
- **Priority:** Must
- **Screen:** `STU-CAMD-01`
- **Friction:** `F-STU-CAMD-01`

**Story**
As a Student,
I want to see the full estimated cost of a trip, including stays and nights out, before I tap "Ci sto",
so that I do not join a trip I cannot afford and drop out at the last minute.

**Acceptance criteria**
1. Given I open a trip, when I look at the cost, then I see the total estimated cost per person.
2. Given the trip has stays and nights out, when I open the cost details, then I see the cost of each part.
3. Given the Organizer has not added the cost of a part yet, when I open the cost details, then I see that this part is "Not defined yet".

**Notes and questions**
- Is the cost an estimate from the Organizer, or real prices from Partners?

#### STU-CAMD-02 · See the travel style of the people in a trip

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-CAMD-02-A`, `STU-CAMD-02-B`
- **Friction:** `F-STU-CAMD-02`

**Story**
As a Student,
I want to see how the other people in a trip like to travel, before I join,
so that I can choose a trip with people who share my mindset.

**Acceptance criteria**
1. Given I edit my profile, when I fill in my travel style, then I can say how I handle problems, if I am fine with basic places to sleep, and my budget level.
2. Given I open a trip, when I look at the people who joined, then I see the travel style of each person.
3. Given a person has not filled in their travel style, when I look at them, then I see "Travel style not shared yet".
4. Given I travelled with a person on Ci sto, when the trip ends, then I can confirm the parts of their travel style that I recognise, without giving a score.

**Notes and questions**
- Feedback describes a style and does not judge the person: two people with different styles should not hurt each other's profile.
- Do we show the budget level to everyone, or only to people in the same trip?

#### STU-CAMD-03 · Confirm a trip before the booking deadline

- **User:** Student
- **Status:** New idea
- **Priority:** Must
- **Screen:** `STU-CAMD-03`
- **Friction:** `F-STU-CAMD-03`

**Story**
As a Student,
I want to know by when I must confirm a trip and see who has already confirmed,
so that the group can book on time and keep the best places and prices.

**Acceptance criteria**
1. Given I joined a trip, when I open it, then I see the date by which I must confirm.
2. Given I open a trip, when I look at the people, then I see who has confirmed and who has not answered yet.
3. Given the deadline is in two days and I have not confirmed, when that day comes, then I get a reminder.
4. Given the deadline has passed and I did not confirm, when I open the trip, then I see that my place is no longer held.

**Notes and questions**
- Does confirming mean paying a deposit, or only saying "yes"?
- How many days before the deadline do we send the reminder?

### Organizer

#### ORG-CAMD-01 · Set a deadline to confirm a trip

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** `ORG-CAMD-01-A`, `ORG-CAMD-01-B`
- **Friction:** `F-ORG-CAMD-01`

**Story**
As an Organizer,
I want to set a deadline by which people must confirm a trip,
so that I know early who is really coming and can book on time.

**Acceptance criteria**
1. Given I create or manage a trip, when I set a confirmation deadline, then everyone who joined sees it with a countdown.
2. Given a Student asks to join, when I open the requests, then I can accept or decline each request.
3. Given the deadline is close, when someone has not confirmed yet, then the app sends them a reminder.
4. Given the deadline has passed, when I open the trip, then I see the final list of people who confirmed, ready for booking.

**Notes and questions**
- What happens to a person who confirms and then drops out after the deadline?
- Accepting or declining requests is part of "manage a plan" (Defined). The deadline, the countdown and the reminders are new.

#### ORG-CAMD-02 · Share the booking tasks of a trip

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-CAMD-02`
- **Friction:** `F-ORG-CAMD-02`

**Story**
As an Organizer,
I want to split the booking tasks of a trip and see who takes care of each one,
so that the work is shared and nothing is booked twice or forgotten.

**Acceptance criteria**
1. Given I manage a trip, when I add a task such as "Book the stay", then I can assign it to one or more people in the trip.
2. Given a task is assigned, when anyone in the trip opens the task list, then they see who takes care of it.
3. Given a person has booked, when they mark the task as done, then everyone sees it as done.
4. Given a task has nobody assigned, when I open the list, then I see it marked as "Nobody yet".

**Notes and questions**
- Can a person add a booking receipt or a link to a task?

#### ORG-CAMD-03 · Build a shared itinerary with parallel plans

- **User:** Organizer
- **Status:** New idea
- **Priority:** Could
- **Screen:** `ORG-CAMD-03-A`, `ORG-CAMD-03-B`
- **Friction:** `F-ORG-CAMD-03`

**Story**
As an Organizer,
I want to create an itinerary that everyone in the trip can see, accept or change, and split it into parallel plans when people want different things,
so that the plans live in one place and nobody has to follow a plan they do not like.

**Acceptance criteria**
1. Given I manage a trip, when I add a day to the itinerary, then everyone in the trip can see it.
2. Given a participant sees the itinerary, when they suggest a change, then I can accept or decline it.
3. Given two people want the beach and two want a museum in the morning, when I create a parallel plan for that morning, then each person can choose one, and the itinerary shows where the group meets again.
4. Given nobody chose a parallel plan, when I open the itinerary, then I see who has not chosen yet.

**Notes and questions**
- Can every participant create a parallel plan, or only the Organizer?

### Partner

#### PAR-CAMD-01 · Show students which friends went to my place

- **User:** Partner
- **Status:** Defined
- **Priority:** Should
- **Screen:** `PAR-CAMD-01`
- **Friction:** `F-PAR-CAMD-03`

**Story**
As a Partner,
I want students to see which people in their Cerchia went to my place and recommend it,
so that they trust my offer and buy from me.

**Acceptance criteria**
1. Given a student opens my offer, when someone in their Cerchia went there, then they see that person's name and recommendation.
2. Given nobody in their Cerchia went there, when they open my offer, then they see recommendations from locals, if there are any.
3. Given my place has no recommendations yet, when a student opens my offer, then they see the offer without a recommendations section.

**Notes and questions**
- Can a Partner answer a recommendation?

#### PAR-CAMD-02 · Appear as a stop in night routes in my area

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-CAMD-02-A`, `PAR-CAMD-02-B`
- **Friction:** `F-PAR-CAMD-01`

**Story**
As a Partner,
I want my place to be suggested as a stop when students plan a night out in my area,
so that students find me inside Ci sto and I know they came from it.

**Acceptance criteria**
1. Given I edit my business profile, when I add my area and my type of place (for example beer bar, wine bar, club), then my place can be suggested in night routes.
2. Given a student plans a night in my area, when they choose a type of night, then my place can appear as one of the stops.
3. Given students came to my place through Ci sto, when I open my profile, then I see how many came, without their personal data.

**Notes and questions**
- Who decides the order of the stops: the student, Ci sto or sponsored Partners?

#### PAR-CAMD-03 · Offer a package with another place

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-CAMD-03`
- **Friction:** `F-PAR-CAMD-02`

**Story**
As a Partner,
I want to create a package with another Partner, for example a drink in my bar and entry to their club,
so that students choose our package in Ci sto instead of comparing offers on other apps.

**Acceptance criteria**
1. Given I manage my offers, when I invite another Partner to a package, then they can accept or decline.
2. Given both Partners accepted, when a student opens either place, then they see the package and its price.
3. Given a student buys the package, when they open their plan, then they see both places and the times.

**Notes and questions**
- How do the two Partners split the money?

## 4. Mockups

None yet.

## 5. Open questions

- Is switching between apps (WhatsApp, booking sites, Tricount) a real pain for students, or just normal? (who should answer: team)
- Do Partners really not know where their student customers come from? (who should answer: partner)
- Is the cost of a trip an estimate from the Organizer, or real prices from Partners? (who should answer: team)
- What happens to a person who confirms and then drops out after the deadline? (who should answer: team)
- Who decides the order of the stops in a night route: the student, Ci sto or sponsored Partners? (who should answer: Max)
- How do two Partners split the money of a shared package? (who should answer: partner)

## 6. Dependencies

- A team decision on what "confirm" means: a deposit or only a "yes" (STU-CAMD-03, ORG-CAMD-01).
- A team decision on what is shown to everyone and what only inside a trip, for example the budget level (STU-CAMD-02).
- Partners who agree to publish offers, packages and their area in Ci sto (PAR-CAMD-02, PAR-CAMD-03).
