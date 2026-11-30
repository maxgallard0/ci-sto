# Deliverable: Pieter

| | |
|---|---|
| **Author** | Pieter |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-11-30 |
| **Type** | User stories and mockups |

## 1. Role or flow

- **Student:** Deciding to join when you do not know the group, and being together during the trip (deciding as a group, splitting costs). Main idea: a Student judges the group, not only the activity. Show who is in.
- **Organizer:** Collecting input, money and local knowledge before booking. Main idea: one place for input, deposits and tips, so the Organizer does not have to chase people across chats and payment apps.
- **Partner:** Trusting a student group before accepting a large booking. Main idea: group history, house rules and ratings lower the risk for the Partner.
- **New ideas:** participant list with shared interests, group polls, split costs, deposits, group questions, group size and house rules, ratings of groups by Partners.

## 2. Problem definition

### Student

- **Context:** A group of about 12 Strategic Design students in Milan plans a 4-day trip to Amsterdam (5–8 Dec). Most do not know the city, and not everyone knows each other well.
- **Profile:** A master's student in Milan, about 22–26 years old. Plans trips today in WhatsApp groups and splits costs in apps like Tikkie or Wie betaalt wat. Wants a good trip with the right people, at a fair price.
- **Job:** When a group trip comes up, I want to know if the plan and the people fit me, so I can say "I'm in" with confidence and enjoy the trip.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-STU-PIE-01` | Before | "If I don't know the group, I judge the people by the activity. A tough hike attracts my kind of people, a museum could be anyone." | Anxiety | Observed |
| `F-STU-PIE-02` | Before | "At 25 I don't want to sleep in a hostel anymore." The type of stay does not fit everyone in the group. | Anxiety | Observed |
| `F-STU-PIE-03` | During | Every day the group has to decide again: cook or eat out, go out or not. Not everyone wants the same pace. | Push | Observed |
| `F-STU-PIE-04` | During | Costs are paid by a different person each time and tracked in a separate app, apart from the plan and the chat. | Habit | Observed |
| `F-STU-PIE-05` | Before | "I know the city but can't join." Local tips get lost in a WhatsApp chat and never reach the plan. | Push | Observed |

- **Point of view:** A Student needs to see who else is joining and what the plan really looks like, because they decide on the group and the whole trip, not only on the activity.
- **How might we:** How might we show a Student who else is joining, so they can judge the group and not only the activity? How might we make group decisions during a trip quick and light?

### Organizer

- **Context:** One or two students take responsibility for booking the Amsterdam trip for the whole group.
- **Profile:** A student who likes to make things happen. Collects input in group chats, books the stay and asks everyone for money.
- **Job:** When I organise a group trip, I want to collect input, money and commitments in one place, so I can book with confidence and keep the group aligned.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-ORG-PIE-01` | Before | Collecting and weighing the input of 12 or more people in a group chat is slow and messy. | Push | Observed |
| `F-ORG-PIE-02` | Before | Before booking the big cost (boat or stay), the Organizer must collect money from everyone and track who has paid. | Push | Observed |
| `F-ORG-PIE-03` | During | Outside conditions (wind, weather) change the plan, and the route must be re-aligned with the group on the go. | Push | Observed |
| `F-ORG-PIE-04` | Before | Without local knowledge, you book in the touristy centre and miss the better neighbourhoods just outside it (De Pijp, Jordaan, along the Amstel). | Anxiety | Assumption |
| `F-ORG-PIE-05` | Before | Places to stay in Amsterdam are expensive, which makes it hard to keep the trip affordable for students. | Anxiety | Assumption |

- **Point of view:** An Organizer needs one place for input, money and local advice, because today these are spread over chats, payment apps and personal contacts.
- **How might we:** How might we help an Organizer collect money and commitments before booking? How might we connect an Organizer to local tips for a city they do not know?

### Partner

- **Context:** A place to stay (Airbnb host or hostel) or a venue (for example a museum) in Amsterdam gets a request from a student group.
- **Profile:** A small business or host that wants bookings, but also wants to protect its place and reputation.
- **Job:** When a student group wants to book, I want to know who they are and that they will behave, so I can accept a large booking without risk.

| ID | Moment | Friction | Force | Evidence |
|---|---|---|---|---|
| `F-PAR-PIE-01` | Before | A large group booking is quick revenue, but there is always the risk of people who do not behave. | Anxiety | Assumption |
| `F-PAR-PIE-02` | Before | A private host (Airbnb) is less ready for large groups than a hostel. | Habit | Assumption |
| `F-PAR-PIE-03` | Before | The Partner cannot check that the group is real and will show up. | Anxiety | Assumption |

- **Point of view:** A Partner needs trust in a student group before booking, because one bad group can cost more than the booking earns.
- **How might we:** How might we show a Partner that a group is trustworthy before they accept a booking?

## 3. User stories

### Student

#### STU-PIE-01 · See who else is joining a plan

- **User:** Student
- **Status:** New idea
- **Priority:** Must
- **Screen:** `STU-PIE-01`
- **Friction:** `F-STU-PIE-01`

**Story**
As a Student,
I want to see who else has joined a plan and what we have in common,
so that I can judge the group, and not only the activity, before I tap "Ci sto".

**Acceptance criteria**
1. Given I open the Amsterdam trip, when I look at the plan page, then I see how many people have joined and their profile photos and names.
2. Given someone who joined is in my Cerchia, when I open the plan, then I see them first, marked as part of my Cerchia.
3. Given I tap a participant, when their profile opens, then I see the interests we share.
4. Given nobody has joined yet, when I open the plan, then I see "Be the first to join" and the Organizer's profile.

**Notes and questions**
- Can every Student see all participants, or only people from their Cerchia? (privacy)
- Is a participant list part of the Defined plan page? If so, the status becomes `Defined`.

#### STU-PIE-02 · Decide together with a quick poll

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-PIE-02`
- **Friction:** `F-STU-PIE-03`

**Story**
As a Student on a trip,
I want to vote quickly on group choices like where to eat or whether we go out,
so that we decide fast without long discussions in the chat.

**Acceptance criteria**
1. Given I am in the group chat of a plan, when I create a poll with two or more options, then everyone in the plan sees it in the chat.
2. Given a poll is open, when I tap an option, then my vote counts and I see the current result.
3. Given I do not want to join tonight's choice, when I vote, then I can pick "I'll skip this one" without leaving the plan.
4. Given the poll has a deadline, when the time ends, then the chat shows the winning option.

**Notes and questions**
- Who can close a poll: anyone, or only the Organizer?

#### STU-PIE-03 · Split costs inside the plan

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-PIE-03`
- **Friction:** `F-STU-PIE-04`

**Story**
As a Student on a trip,
I want to add what I paid and choose who shares the cost,
so that we stay even without a separate app.

**Acceptance criteria**
1. Given I paid for groceries, when I add the amount and select who eats with us, then the cost is split equally among them.
2. Given costs were added by several people, when I open the balance, then I see what I owe or what I get back.
3. Given I select nobody, when I try to save the cost, then I see "Choose at least one person".
4. Given the trip is over, when I open the balance, then I see who still has to pay whom.

**Notes and questions**
- Does Ci sto handle the payment itself, or only show the balance?
- Reference: the structure of Wie betaalt wat, a Dutch app many students already use (costs, balance, settle up).

### Organizer

#### ORG-PIE-01 · Collect money before booking

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** `ORG-PIE-01`
- **Friction:** `F-ORG-PIE-02`

**Story**
As an Organizer,
I want to ask every participant for a deposit and see who has paid,
so that I can book the stay without chasing people or paying for others.

**Acceptance criteria**
1. Given my plan is published, when I set a deposit amount and a deadline, then every participant sees the request in the plan.
2. Given participants are paying, when I open the payment overview, then I see who has paid and who has not.
3. Given someone has not paid on the deadline, when the deadline passes, then they get a reminder and I see them marked "Not paid".
4. Given everyone has paid, when I open the overview, then I see "Ready to book".

**Notes and questions**
- What happens to a deposit when someone drops out? Refund or not?
- Does the money go through Ci sto or straight to the Organizer?

#### ORG-PIE-02 · Ask the group for input on the plan

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-PIE-02`
- **Friction:** `F-ORG-PIE-01`

**Story**
As an Organizer,
I want to ask participants for their preferences in a structured way,
so that I can make decisions for the group without reading through hundreds of chat messages.

**Acceptance criteria**
1. Given I manage a plan, when I create a question for the group (for example "Airbnb or hostel?"), then all participants get it in the plan.
2. Given participants answered, when I open the question, then I see a summary of the answers.
3. Given someone has not answered, when I open the question, then I see who is still missing.
4. Given I made a decision, when I mark an option as chosen, then the plan page shows the decision.

**Notes and questions**
- Overlaps with the poll in STU-PIE-02. Could it be the same feature, used before and during the trip?

#### ORG-PIE-03 · Get local tips for the city

- **User:** Organizer
- **Status:** Defined
- **Priority:** Should
- **Screen:** `ORG-PIE-03`
- **Friction:** `F-ORG-PIE-04`

**Story**
As an Organizer of a trip to a city I do not know,
I want to see recommendations from locals and friends who know the city,
so that we stay and go out in the good neighbourhoods, not only in the touristy centre.

**Acceptance criteria**
1. Given I create a plan for Amsterdam, when I open the recommendations, then I see tips from locals and from people in my Cerchia who know the city.
2. Given someone from my Cerchia knows Amsterdam but does not join, when I ask them for tips, then they can add recommendations to my plan.
3. Given I like a tip, when I add it to the plan, then participants see it on the plan page with the name of who recommended it.
4. Given there are no tips for this city, when I open the recommendations, then I see "No tips yet" and an option to ask my Cerchia.

**Notes and questions**
- Status is Defined because recommendations from locals already exist. Asking a non-participant for tips (criterion 2) may be a New idea.

### Partner

#### PAR-PIE-01 · Check a group before accepting a booking

- **User:** Partner
- **Status:** New idea
- **Priority:** Must
- **Screen:** `PAR-PIE-01`
- **Friction:** `F-PAR-PIE-01`, `F-PAR-PIE-03`

**Story**
As a Partner,
I want to see who is in a student group and how they behaved on earlier plans,
so that I can accept a group booking with confidence.

**Acceptance criteria**
1. Given a group sends a booking request, when I open it, then I see the dates, group size, Organizer and participants with their university.
2. Given the group members joined earlier plans, when I open the request, then I see ratings from other Partners.
3. Given I trust the group, when I tap "Accept", then the Organizer gets a confirmation in the plan.
4. Given the group has no history yet, when I open the request, then I see "New group" and can still accept or decline.

**Notes and questions**
- Which information about participants may a Partner see? (privacy)

#### PAR-PIE-02 · Set group size and house rules

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** `PAR-PIE-02`
- **Friction:** `F-PAR-PIE-02`

**Story**
As a Partner,
I want to set the maximum group size and my house rules on my offer,
so that I only get groups that fit my place and know the rules before they book.

**Acceptance criteria**
1. Given I create an offer, when I set a maximum group size, then groups larger than that cannot send a request.
2. Given I add house rules, when an Organizer opens my offer, then they see the rules before they can send a request.
3. Given an Organizer sends a request, when they confirm, then they must accept the house rules for the whole group.
4. Given a participant joins later, when they tap "Ci sto", then they also see and accept the house rules.

**Notes and questions**
- Who is responsible if one participant breaks the rules: the participant, the Organizer or the group?

#### PAR-PIE-03 · Rate a group after their stay

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-PIE-03`
- **Friction:** `F-PAR-PIE-01`

**Story**
As a Partner,
I want to rate a student group after their stay,
so that other Partners can trust good groups and avoid problems.

**Acceptance criteria**
1. Given a group has checked out, when I open the booking, then I can give a rating and a short comment.
2. Given I gave a rating, when another Partner gets a request from members of this group, then they see my rating.
3. Given I do not rate within 14 days, when the period ends, then the booking closes without a rating.

**Notes and questions**
- Can students see and respond to their rating?
- Does a rating belong to the group, the Organizer or each participant?

## 4. Mockups

All frames are final mockups, 390 × 844 px, made with the colours, fonts and components in `docs/design-system.md`. Names and data in the frames are invented.

| Frame | Story | Image or link | Notes |
|---|---|---|---|
| `STU-PIE-01` | STU-PIE-01 | [STU-PIE-01.png](STU-PIE-01.png) | Plan page with "Who's in", Cerchia first, shared interests |
| `STU-PIE-02` | STU-PIE-02 | [STU-PIE-02.png](STU-PIE-02.png) | Poll card inside the group chat |
| `STU-PIE-03` | STU-PIE-03 | [STU-PIE-03.png](STU-PIE-03.png) | Costs per day with my share per cost (+ I get back, − I owe), tabs for Balance and Settle up |
| `ORG-PIE-01` | ORG-PIE-01 | [ORG-PIE-01.png](ORG-PIE-01.png) | Deposit overview, who has not paid |
| `ORG-PIE-02` | ORG-PIE-02 | [ORG-PIE-02.png](ORG-PIE-02.png) | Group question with results and missing answers |
| `ORG-PIE-03` | ORG-PIE-03 | [ORG-PIE-03.png](ORG-PIE-03.png) | Local tips, add to plan, ask Cerchia |
| `PAR-PIE-01` | PAR-PIE-01 | [PAR-PIE-01.png](PAR-PIE-01.png) | Booking request with group rating |
| `PAR-PIE-02` | PAR-PIE-02 | [PAR-PIE-02.png](PAR-PIE-02.png) | Offer with max group size and house rules |
| `PAR-PIE-03` | PAR-PIE-03 | [PAR-PIE-03.png](PAR-PIE-03.png) | Rating form after checkout |

- **Figma file:** None
- **Other files (videos, renders, PDFs):** None

New components, not in the design system yet: poll card with result bars, progress meter, number stepper (− / +) and star rating. They use only existing tokens.

## 5. Open questions

- Can every Student see all participants of a plan, or only people from their Cerchia? (team)
- Does Ci sto handle payments (deposits, split costs) itself, or only show who owes what? (team / payment partner)
- What happens to a deposit when someone drops out? (team)
- Are the group poll (STU-PIE-02) and the group question (ORG-PIE-02) one feature? (team)
- Which participant information may a Partner see, and can students see and reply to Partner ratings? (team)
- Partner actions like "Accept group" use the blue secondary button, because ci-sto-red is only for "Ci sto". Is that right? (Max)
- Final tabs: I propose Plans, Chats, Cerchia and Profile for Students, and Requests, Offers, Chats and Profile for Partners. (team)

## 6. Dependencies

- A team decision on payments and, if Ci sto handles money, a payment partner.
- A team decision on privacy: what Students and Partners see about other people.
- Partners in Amsterdam (stay or venue) to test PAR-PIE-01 to 03. None confirmed.
- People in the Cerchia who know Amsterdam, for the local tips in ORG-PIE-03.
