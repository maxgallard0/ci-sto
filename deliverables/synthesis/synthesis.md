# Synthesis: 2026-12-10

| | |
|---|---|
| **Author** | Claude, for Max |
| **Role** | Student, Organizer, Partner |
| **Date** | 2026-12-10 |
| **Type** | Synthesis |
| **Sources** | Elena (`team/elena`, commit `e2c332f`), Melis (`team/melis`, `64000b1`), Amber (`team/amber`, `1256b71`), Giuli (`team/giuli`, `ce620af`), Riccardo (`team/riccardo`, `93f092a`), Pieter (`team/pieter`, `27f7227`), Camila (`team/camila`, `d847d40`) |

**Read this first.**

- **Sources.** The seven deliverables come from their open pull requests at the commits above. They are not merged into `main` yet. Max approved this. Frame links point to `../<name>/<file>`. They will work once each pull request is merged.
- **What this file does.** It merges the seven deliverables into one version, gives final IDs (`STU-01`, `ORG-01`, `PAR-01`, `F-STU-01` …) and shows conflicts, gaps and new ideas. It does not decide anything. The team decides.
- **How stories were merged.** Two stories were merged only when they have the same user and the same need, and all their acceptance criteria can be true at the same time. When only the words on the screen differ (for example an empty-state message), the story was merged, both wordings stay in the criterion, and the wording is a conflict in section 5. When the rules differ, the stories stay separate and the conflict is in section 5. Each merged criterion ends with its source story and criterion number, for example `(STU-GIU-01 #2)`.
- **How stories are ordered.** By flow, then by priority (`Must`, `Should`, `Could`). Inside the same priority: merged stories first, then by first source ID in alphabetical order. Stories with a `Priority conflict` come last in their flow, sorted by their first source ID.
- **Nothing is invented.** Story text, criteria, notes and evidence marks come from the sources. Text written for the synthesis (merged frictions, contexts, notes) only combines what the sources say.

## 1. Inventory

| Person | Frictions (Student / Organizer / Partner) | Stories (Student / Organizer / Partner) | Frames | Missing or incomplete |
|---|---|---|---|---|
| Elena | 5 / 4 / 4 | 6 / 5 / 3 | 36, as Figma links | None. 9 frames (`STU-ELE-05`, `STU-ELE-06`, `ORG-ELE-05`) link to the Figma file, not to the frame. Also a brand proposal, not approved. |
| Melis | 5 / 4 / 3 | 3 / 3 / 3 | 0 (all "To draw") | Mockups. |
| Amber | 5 / 4 / 5 | 4 / 3 / 3 | 0 | Mockups: the template row is still in the table. The template instructions are still at the top of the file. Dependencies: only "Figma crash course". |
| Giuli | 5 / 4 / 3 | 5 / 4 / 3 | 14 PNG | None. One proto-persona per friction. The Organizer friction `F-ORG-GIU-04` (Nico) has no profile, job or point of view. |
| Riccardo | 4 / 4 / 3 | 4 / 3 / 3 | 23 PNG | None. A blank line splits the mockup table, so the Organizer and Partner rows do not show as a table. |
| Pieter | 5 / 5 / 3 | 3 / 3 / 3 | 9 PNG | None. |
| Camila | 4 / 5 / 4 | 3 / 3 / 3 | 0 ("Work in progress") | Mockups. |
| **Total** | **33 / 30 / 25 = 88** | **28 / 24 / 21 = 73** | **82** | |

**After the synthesis:** 26 / 26 / 15 = 67 final frictions and 25 / 23 / 19 = 67 final stories.

**Who has not delivered.** Seven people delivered. The team has about 12 people, but the full list is not in the repository. **Open question for Max:** who else is on the team, and who has not delivered yet?

## 2. Problem definition

Frictions are grouped by moment (Before, During, After), then by force (Push, Pull, Anxiety, Habit). Frictions that say the same thing are merged. Every source keeps its own force and `Observed` or `Assumption` mark: when sources differ, the cell names each author.

### Student

- **Context:** Milan, the first months of a master's degree. Free weekends, short trips and summer trips on a small budget, for example Amsterdam (5–8 December), Prague, Rome, Croatia and Puglia. Plans start in WhatsApp groups and change at the last minute. Ideas come from Instagram, TikTok, travel creators and the internet. Some students now plan with AI assistants. Some trips are run by organised groups with a set program.
  Sources: Elena, Melis, Amber, Giuli, Riccardo, Pieter, Camila.
- **Profile:** A master's student in Milan, international or Italian, who wants to travel and meet new people on a student budget. Finds ideas on social media, plans in WhatsApp groups and splits costs in apps like Tikkie or Wie betaalt wat (Pieter, who gives an age of about 22–26). Wants local experiences, not tourist spots, with people they can trust. Some variants:
  - does not start plans and joins when someone invites her (Amber);
  - wanted to travel for a long time but does not know how to plan a trip (Melis);
  - travels without friends and wants a person in charge (Riccardo);
  - Giuli's five proto-personas: Mei (only goes when someone she knows goes), Matteo (never reads the chat), Clara (joins alone, wants to be let in), Sofía (wants to keep the new people she meets) and Madison (a "no" makes her give up).
- **Job:** When I have free time or a free weekend, I want to join a well-planned trip that fits me, with people I can trust and good local tips, so I can enjoy a new place without stress, risk or surprise costs.
  Sources: the jobs of Elena, Melis, Amber, Giuli (Mei, Matteo, Clara, Sofía, Madison), Riccardo, Pieter and Camila.

| ID | Moment | Friction | Force | Evidence | Sources |
|---|---|---|---|---|---|
| `F-STU-01` | Before | I can't find a good place to stay that I can afford. | Push | Observed | F-STU-MEL-04 (Melis) |
| `F-STU-02` | Before | I can't tell if a plan is worth my money compared to my other options. | Push | Observed | F-STU-AMB-04 (Amber) |
| `F-STU-03` | Before | Matteo: A plan changed at the last minute and I didn't even find out. When I did, I felt frustrated. | Push | Observed | F-STU-GIU-02 (Giuli) |
| `F-STU-04` | Before | "I know the city but can't join." Local tips get lost in a WhatsApp chat and never reach the plan. | Push | Observed | F-STU-PIE-05 (Pieter) |
| `F-STU-05` | Before | I have wanted to go on a trip for a long time, but I never knew how to plan and arrange it. | Pull | Observed | F-STU-MEL-01 (Melis) |
| `F-STU-06` | Before | I want a trip where everything is organised and I know the full price before I go. | Pull | Observed | F-STU-RIC-02 (Riccardo) |
| `F-STU-07` | Before | I don't know where to eat and go out in a new city. I want advice from locals and friends who have been there, not random reviews. | Pull (all) | Observed (all) | F-STU-MEL-03 (Melis), F-STU-AMB-03 (Amber) |
| `F-STU-08` | Before | I moved to Milan to meet international people I can learn from. Outside an international master's, I would not know where to find them. | Pull | Assumption | F-STU-ELE-03 (Elena) |
| `F-STU-09` | Before | I don't know who the right people are to travel with. I won't join a group of strangers unless I can see the people and the vibe first; if I don't know the group, I can only judge it by the activity. I go once someone I know is there. | Anxiety (all) | Observed (all) | F-STU-MEL-02 (Melis), F-STU-AMB-02 (Amber), F-STU-GIU-01 (Giuli), F-STU-PIE-01 (Pieter) |
| `F-STU-10` | Before | Clara: I joined the Amsterdam trip, but everyone else in the group already knows each other. I feel intimidated and I don't know if they will include me. | Anxiety | Observed | F-STU-GIU-03 (Giuli) |
| `F-STU-11` | Before | Madison: I asked to join an Amsterdam plan and I wasn't accepted. I felt rejected, and I don't feel like trying Ci sto again. | Anxiety | Assumption | F-STU-GIU-05 (Giuli) |
| `F-STU-12` | Before | I avoid fixed dates because something better might come up, or I might be tired. | Anxiety | Observed | F-STU-AMB-01 (Amber) |
| `F-STU-13` | Before | "At 25 I don't want to sleep in a hostel anymore." The type of stay does not fit everyone in the group. | Anxiety | Observed | F-STU-PIE-02 (Pieter) |
| `F-STU-14` | Before | I trust some friends more than others, so a recommendation counts only if it comes from the right person. | Anxiety | Observed | F-STU-CAM-03 (Camila) |
| `F-STU-15` | Before | A friend who moved to Milan finds no one with her interests in her class, so she often goes back to her home town instead of building a group here. | Habit | Observed (a friend) | F-STU-ELE-04 (Elena) |
| `F-STU-16` | Before | I never start plans myself. I wait for someone to push me. | Habit | Observed | F-STU-AMB-05 (Amber) |
| `F-STU-17` | Before | We picked places from reels and TikToks, and we did not know if they were right for us. | Habit | Observed | F-STU-CAM-01 (Camila) |
| `F-STU-18` | Before | I did not say what I wanted from the trip, and during the trip I felt it was not my plan. | Habit | Assumption | F-STU-CAM-04 (Camila) |
| `F-STU-19` | During | We joined a group trip with a set program, but it was too touristy. Once there, each of us wanted different things (shopping, museums, Christmas markets, brutalist buildings), and we did not know how to plan our own route. | Push | Observed | F-STU-ELE-02 (Elena) |
| `F-STU-20` | During | On my trip to Prague the organizer group planned it badly, so I had to plan everything myself with Google Maps, and not all of it was accurate. | Push | Observed | F-STU-MEL-05 (Melis) |
| `F-STU-21` | During | Every day the group has to decide again: cook or eat out, go out or not. Not everyone wants the same pace. | Push | Observed | F-STU-PIE-03 (Pieter) |
| `F-STU-22` | During | In a new city it is hard to find what locals do and which places are good. We end up in tourist traps, and the good tips come only once we are there. | Pull (Elena, Camila); Push (Riccardo) | Observed (all) | F-STU-ELE-01 (Elena), F-STU-RIC-01 (Riccardo), F-STU-CAM-02 (Camila) |
| `F-STU-23` | During | If I travel without my friends, I want a person in charge I can trust and ask for help. | Anxiety | Observed | F-STU-RIC-03 (Riccardo) |
| `F-STU-24` | During | Costs are paid by a different person each time and tracked in a separate app, apart from the plan and the chat. | Habit | Observed | F-STU-PIE-04 (Pieter) |
| `F-STU-25` | After | In Prague we took about 1,200 photos and put them on iCloud Drive. A friend with Android could not open them, and I could not download them on my iPhone. On WhatsApp the photos lose quality. | Push | Observed | F-STU-ELE-05 (Elena) |
| `F-STU-26` | After | After a trip, the new friendships fade: we go back to our usual friends, we don't see the new people every day, and nobody takes the next step. | Pull (Giuli); Habit (Riccardo) | Assumption (Giuli); Observed (Riccardo) | F-STU-GIU-04 (Giuli), F-STU-RIC-04 (Riccardo) |

- **Point of view:** A Student needs to see who is going, what the plan really is and what it costs, and to get trusted local tips, because a group of strangers, an unclear plan and tourist-only sources stop them from going, or make the trip feel like it is not their own.
  Sources: Elena, Melis, Amber, Giuli (five persona versions), Riccardo, Pieter, Camila.
- **How might we:**
  - How might we help a Student get trusted local tips (from locals and friends) before the trip, not only once they are there? (Elena, Melis, Riccardo, Camila)
  - How might we help a Student judge and trust a group, its people and its vibe, before they join, and feel safe without their friends? (Melis, Amber, Giuli, Riccardo, Pieter)
  - How might we help a Student find people with the same interests outside their class? (Elena)
  - How might we make planning a trip feel easy for a Student who has never organised one? (Melis)
  - How might we make saying "I'm in" feel confident, and give a Student a push to commit without pressure? (Amber)
  - How might we help a Student feel part of a group once they are in it? (Giuli)
  - How might we keep a plan clear for everyone when the details change at the last minute? (Giuli)
  - How might we tell a Student that a plan is not for them without breaking the Ci sto promise? (Giuli)
  - How might we make group decisions during a trip quick and light? (Pieter)
  - How might we help people who met on a trip stay in touch and take the next step together? (Giuli, Riccardo)
  - How might we help everyone on a trip keep all the photos, in full quality, on any phone? (Elena)

### Organizer

- **Context:** A student plans a trip or an evening for friends or classmates: Amsterdam (5–8 December), Prague, Rome, summer trips with 7 to 10 friends, a trip to Scotland and Ireland, dinners at home. Planning happens in WhatsApp groups with hundreds of messages, shared docs, PDFs, Google Maps lists, flight search sites and Airbnb. Sometimes several Organizers plan together. During the trip, the group comes to them with every problem.
  Sources: Elena, Melis, Amber, Giuli, Riccardo, Pieter, Camila.
- **Profile:** The student who always ends up organising, alone or with a co-organiser. Uses Google Maps, reviews, AI assistants, cheap-flight searches and tips from friends. Feels responsible for the group having a good time, and gets tired or blamed when things go wrong. Giuli's proto-personas: Chiara (wants everyone informed, won't chase people), Tomás (mentors newcomers) and Lorenzo (plans for old friends).
- **Job:** When I organise a trip for a group, I want everyone to agree on a plan that fits their budgets and wishes, and to collect input, money and information in one place, so I can book with confidence, share the work and enjoy the trip too.
  Sources: the jobs of Elena, Melis, Amber, Giuli (Chiara, Tomás, Lorenzo), Riccardo, Pieter and Camila.

| ID | Moment | Friction | Force | Evidence | Sources |
|---|---|---|---|---|---|
| `F-ORG-01` | Before | Everyone in the group has a different budget, and it is hard to find and manage a trip that fits all of them. | Push (all) | Observed (all) | F-ORG-AMB-01 (Amber), F-ORG-RIC-02 (Riccardo) |
| `F-ORG-02` | Before | Collecting and weighing everyone's ideas (from several Organizers, or from 12 or more people in a group chat) is slow and messy. There is no good place to collect them. | Push (all) | Observed (all) | F-ORG-ELE-01 (Elena), F-ORG-PIE-01 (Pieter) |
| `F-ORG-03` | Before | Trying to please everyone while planning was tiring. | Push | Observed | F-ORG-AMB-03 (Amber) |
| `F-ORG-04` | Before | I have to convince everyone in the group to say yes to the same trip. | Push | Observed | F-ORG-RIC-01 (Riccardo) |
| `F-ORG-05` | Before | Before booking the big cost (boat or stay), the Organizer must collect money from everyone and track who has paid. | Push | Observed | F-ORG-PIE-02 (Pieter) |
| `F-ORG-06` | Before | Even when a place has 10,000 reviews on Google, they are not always accurate and not for my friends' style. I need real advice from people I trust. | Push | Observed | F-ORG-MEL-01 (Melis) |
| `F-ORG-07` | Before | Flights between two cities decided our dates, not what we wanted. | Push | Observed | F-ORG-CAM-01 (Camila) |
| `F-ORG-08` | Before | Nobody said what they wanted from the trip, so I planned what I like and the others missed going out dancing. | Push | Observed | F-ORG-CAM-03 (Camila) |
| `F-ORG-09` | Before | To book ferries, flights, museums or a rental car, and to know which days places are closed, there is no transport or there is a fair, I check many websites and I do not know which ones to trust. | Push | Observed | F-ORG-CAM-05 (Camila) |
| `F-ORG-10` | Before | Written comments are not enough. I need to see something real, like photos or videos from people who were there. | Pull | Observed | F-ORG-MEL-04 (Melis) |
| `F-ORG-11` | Before | Without local knowledge we miss the special local experiences and the better neighbourhoods, and we book in the touristy centre. | Pull (Riccardo); Anxiety (Pieter) | Observed (Riccardo); Assumption (Pieter) | F-ORG-RIC-04 (Riccardo), F-ORG-PIE-04 (Pieter) |
| `F-ORG-12` | Before | With a big group, it is hard to find shared interests and places that everyone enjoys, especially when I don't know the city. | Anxiety | Assumption | F-ORG-MEL-03 (Melis) |
| `F-ORG-13` | Before | She wanted to see much more than I did. I was afraid to dim her enthusiasm, and afraid I'd get tired. | Anxiety | Observed | F-ORG-AMB-02 (Amber) |
| `F-ORG-14` | Before | People like me avoid fixed dates, so I don't know who is really coming. | Anxiety | Assumption | F-ORG-AMB-04 (Amber) |
| `F-ORG-15` | Before | Lorenzo: My friends and I already have our Cerchia. For Amsterdam I made a plan just for us, six spots for five friends, and a stranger asked for the last one. We don't want someone new, but saying no feels bad. | Anxiety | Assumption | F-ORG-GIU-03 (Giuli) |
| `F-ORG-16` | Before | Places to stay in Amsterdam are expensive, which makes it hard to keep the trip affordable for students. | Anxiety | Assumption | F-ORG-PIE-05 (Pieter) |
| `F-ORG-17` | Before | We shared the itinerary as a PDF: a fixed file that the group cannot change or react to. | Habit | Observed | F-ORG-ELE-02 (Elena) |
| `F-ORG-18` | Before | To plan Rome, I counted on friends who went there before, because I had no other source I trust. | Habit | Observed | F-ORG-MEL-02 (Melis) |
| `F-ORG-19` | Before | Tomás: I invite newcomers to the Amsterdam trip because I know what it's like to arrive alone, but they stay on the side when the others already know each other. | Habit | Assumption | F-ORG-GIU-02 (Giuli) |
| `F-ORG-20` | During | The trip information was spread over a PDF, a shared Google Maps list and yet another WhatsApp group. | Push | Observed | F-ORG-ELE-03 (Elena) |
| `F-ORG-21` | During | Chiara: To keep everyone happy, I changed the Amsterdam dinner plan, but not everyone takes part in the chat. Matteo didn't read a single message, and I can't chase each person like a baby: we're adults. | Push | Assumption | F-ORG-GIU-01 (Giuli) |
| `F-ORG-22` | During | Nico: In Amsterdam I went to a bar with my friends and a few new people. Late at night we wanted to eat, but the kitchen had closed. We moved some chairs to sit together and we were loud, and the owner got angry and spoke to us badly. We felt unwelcome, and there was nowhere to complain. | Push | Assumption | F-ORG-GIU-04 (Giuli) |
| `F-ORG-23` | During | Outside conditions (wind, weather) change the plan, and the route must be re-aligned with the group on the go. | Push | Observed | F-ORG-PIE-03 (Pieter) |
| `F-ORG-24` | During | I organised everything, the group kept complaining, and I felt alone and unappreciated. | Push | Observed | F-ORG-CAM-02 (Camila) |
| `F-ORG-25` | During | When something goes wrong, the group blames me: an activity that is not fun, or problems I cannot control, like a broken bathroom or bad wifi. | Anxiety (all) | Observed (all) | F-ORG-RIC-03 (Riccardo), F-ORG-CAM-04 (Camila) |
| `F-ORG-26` | After | After the Prague trip, splitting the costs was a mess, and in the end we did not split them fairly. | Push | Observed | F-ORG-ELE-04 (Elena) |

- **Point of view:** An Organizer needs one shared place where the group agrees on the plan, the budget and who is coming, with trusted local tips, because today input, money and information are spread over chats, files and apps, and when one person decides everything, they also get the blame.
  Sources: Elena, Melis, Amber, Giuli (three persona versions), Riccardo, Pieter, Camila.
- **How might we:**
  - How might we help the group (and several Organizers) agree on the program and on what they want, before the trip starts? (Elena, Amber, Riccardo, Camila)
  - How might we help an Organizer see everyone's budget and wishes early, and plan for different budgets without excluding anyone? (Amber)
  - How might we help an Organizer get a clear yes, money and commitments before booking? (Riccardo, Pieter)
  - How might we help an Organizer get trusted tips from people who have been there, for a city they do not know? (Melis, Pieter)
  - How might we help an Organizer find places that fit the whole group's interests? (Melis)
  - How might we keep all the trip information together for the group? (Elena)
  - How might we help an Organizer make sure a change reaches everyone without chasing them? (Giuli)
  - How might we help an Organizer bring new people into a group that already knows each other? (Giuli)
  - How might we let an Organizer keep a plan for friends without making anyone feel rejected? (Giuli)
  - How might we help a group split the costs of a trip fairly, without long chats? (Elena)

### Partner

- **Context:** Hostels, restaurants, bars, cafés, activities (for example a shooting range), Airbnb hosts and venues in cities that students visit, mostly Amsterdam in early December. Groups of students from other cities come for short trips. They find places by word of mouth, social media, search, AI assistants and booking sites, and they book late. Restaurants are full at weekends and quieter on weekdays. Hostels have empty beds outside peak times.
  Sources: Elena, Melis, Amber, Giuli, Riccardo, Pieter, Camila.
- **Profile:** A small local business or host with no big marketing budget. Plans staff, food and cleaning in advance. Wants full nights, good reviews and customers it can count on, but fears no-shows, unpaid bills, noise and damage from big groups. Giuli's proto-personas: a small bar, a place that went viral, and a board-game café.
- **Job:** When a student group wants to come, I want to know in advance who they are, how many they are, and that they will come, pay and respect my place, so I can plan staff and resources, fill my empty places and turn them into regular customers.
  Sources: the jobs of Elena, Melis, Amber, Giuli (three persona versions), Riccardo, Pieter and Camila.

Most Partner frictions are `Assumption`. Only `F-PAR-ELE-01`, `F-PAR-ELE-03`, `F-PAR-ELE-04` and `F-PAR-CAM-04` are `Observed`. They need the venue interviews (week 3 of the 12-week plan).

| ID | Moment | Friction | Force | Evidence | Sources |
|---|---|---|---|---|---|
| `F-PAR-01` | Before | Outside busy times (weekends, peak weeks and holidays), many of my tables or beds stay empty. | Push (all) | Observed (Elena); Assumption (Amber) | F-PAR-ELE-03 (Elena), F-PAR-AMB-02 (Amber) |
| `F-PAR-02` | Before | We never know in advance if our rooms will be full, so it is hard to plan staff, cleaning and costs. | Push | Observed | F-PAR-ELE-01 (Elena) |
| `F-PAR-03` | Before | On weekdays we do not know before the evening how much food and staff we need, or how much we will earn. | Push | Observed | F-PAR-ELE-04 (Elena) |
| `F-PAR-04` | Before | Students do not find us unless we are first on AI assistants, social media or Booking, and we do not know how to reach big international student groups. | Push (Riccardo); Pull (Elena) | Assumption (all) | F-PAR-RIC-01 (Riccardo), F-PAR-ELE-02 (Elena) |
| `F-PAR-05` | Before | Students choose mostly on price, so we must compete with the cheapest places. | Push | Assumption | F-PAR-RIC-02 (Riccardo) |
| `F-PAR-06` | Before | Viral place: Someone posted a TikTok about my place and now everyone wants to come with Ci sto. I get many plan requests that overlap, I don't know if I can handle them, and I panic. | Push | Assumption | F-PAR-GIU-02 (Giuli) |
| `F-PAR-07` | Before | Board-game café: Students meet at home to play board games and drink, not at my café, and I have no way to be part of those plans. | Pull | Assumption | F-PAR-GIU-03 (Giuli) |
| `F-PAR-08` | Before | A big student group can be loud, make a mess, break the house rules or damage the place, and the risk and liability go up with the size of the group. | Anxiety (all) | Assumption (all) | F-PAR-AMB-03 (Amber), F-PAR-GIU-01 (Giuli), F-PAR-PIE-01 (Pieter), F-PAR-CAM-01 (Camila) |
| `F-PAR-09` | Before | I can't be sure a student group is real and will show up, or that I will earn from it. Group bookings change until the last minute, and some groups book and then do not come. | Anxiety (Amber, Melis, Riccardo, Pieter); Push (Camila) | Assumption (Amber, Melis, Riccardo, Pieter); Observed (Camila) | F-PAR-AMB-01 (Amber), F-PAR-MEL-02 (Melis), F-PAR-RIC-03 (Riccardo), F-PAR-PIE-03 (Pieter), F-PAR-CAM-04 (Camila) |
| `F-PAR-10` | Before | I don't know if a student group will really pay their part. | Anxiety | Assumption | F-PAR-MEL-01 (Melis) |
| `F-PAR-11` | Before | A private host (Airbnb) is less ready for large groups than a hostel. | Habit | Assumption | F-PAR-PIE-02 (Pieter) |
| `F-PAR-12` | During | Enforcing house rules (curfew, alcohol, smoking, occupancy) and safety procedures is harder with a big group, and it can overwhelm my normal capacity. | Push | Assumption | F-PAR-AMB-04 (Amber) |
| `F-PAR-13` | During | I worry a big loud group will scare away my other customers. | Anxiety | Assumption | F-PAR-CAM-02 (Camila) |
| `F-PAR-14` | After | After a student group leaves, I want them to come back and recommend us, but I have no way to stay in touch. | Pull (all) | Assumption (all) | F-PAR-MEL-03 (Melis), F-PAR-AMB-05 (Amber) |
| `F-PAR-15` | After | I worry the group will not pay, or will split the bill and leave some of it unpaid. | Anxiety | Assumption | F-PAR-CAM-03 (Camila) |

- **Point of view:** A Partner needs to reach student groups and to trust them before they arrive, because empty quiet days cost money, but one bad or absent group can cost more than the booking earns.
  Sources: Elena, Melis, Amber, Giuli (three persona versions), Riccardo, Pieter, Camila.
- **How might we:**
  - How might we help a Partner trust that a student group is real, will come, will pay and will behave, before it says yes? (Melis, Amber, Giuli, Riccardo, Pieter, Camila)
  - How might we help a student group show a Partner that it will respect the house rules, even when nobody supervises it? (Amber)
  - How might we help a Partner fill quiet weekdays with student groups, and know a group's size before the day? (Elena)
  - How might we help a small Partner get recommended to students by people they trust? (Riccardo)
  - How might we help a Partner turn a one-time student group into returning customers? (Melis)
  - How might we help a Partner handle a sudden wave of group requests? (Giuli)
  - How might we let a Partner take part in plans that happen at home? (Giuli)

## 3. User stories

Each user starts with an index, then the full stories. Stories marked `Priority conflict` or `Status conflict` keep every version with its source and author.

### Student

| Final ID | Title | Flow | Priority | Status | Sources |
|---|---|---|---|---|---|
| STU-01 | Find people who want the same kind of trip | Profile | Could | New idea | STU-CAM-01 (Camila) |
| STU-02 | Find a group going to a place I want to visit | Find plans | Must | Defined | STU-MEL-02 (Melis) |
| STU-03 | Save travel inspiration to my Ci sto library in one click | Find plans | Should | New idea | STU-AMB-01 (Amber) |
| STU-04 | Find people with my interests | Find plans | Should | Defined | STU-ELE-03 (Elena) |
| STU-05 | Find plans in a language I want to practise | Find plans | Could | New idea | STU-ELE-04 (Elena) |
| STU-06 | Find and join local experiences on my own | Find plans | Could | New idea | STU-RIC-03 (Riccardo) |
| STU-07 | See who is going on a plan before I say "Ci sto" | Join a plan | Must | Status conflict | STU-GIU-01 (Giuli), STU-PIE-01 (Pieter) |
| STU-08 | Check the program before I join a trip | Join a plan | Must | Defined | STU-ELE-02 (Elena) |
| STU-09 | Join a trip that is already planned | Join a plan | Must | Defined | STU-MEL-01 (Melis) |
| STU-10 | See the full price before I join | Join a plan | Must | Defined | STU-RIC-02 (Riccardo) |
| STU-11 | Feel a trip's vibe grow with every person who joins | Join a plan | Should | New idea | STU-AMB-02 (Amber) |
| STU-12 | Get a reward for saying "Ci sto" now | Join a plan | Should | New idea | STU-AMB-03 (Amber) |
| STU-13 | Find another plan when one doesn't work out | Join a plan | Should | New idea | STU-GIU-05 (Giuli) |
| STU-14 | Get a personal plan to save for the trip | Join a plan | Could | New idea | STU-AMB-04 (Amber) |
| STU-15 | See trusted local tips for the city of my trip | Recommendations | Should | Defined | STU-ELE-01 (Elena), STU-MEL-03 (Melis), STU-RIC-01 (Riccardo) |
| STU-16 | Get local tips for young people before the trip | Recommendations | Should | New idea | STU-CAM-02 (Camila) |
| STU-17 | See recommendations from friends with my taste | Recommendations | Should | Defined | STU-CAM-03 (Camila) |
| STU-18 | See what changed in a plan when I open it | Chat and plan changes | Should | New idea | STU-GIU-02 (Giuli) |
| STU-19 | Feel welcome in a group where everyone knows each other | Chat and plan changes | Should | New idea | STU-GIU-03 (Giuli) |
| STU-20 | Decide together with a quick poll | Chat and plan changes | Should | New idea | STU-PIE-02 (Pieter) |
| STU-21 | Follow a route made for my interests | During the trip | Should | New idea | STU-ELE-06 (Elena) |
| STU-22 | Split costs inside the plan | Costs | Should | New idea | STU-PIE-03 (Pieter) |
| STU-23 | Share the trip photos in one album | Photos | Should | New idea | STU-ELE-05 (Elena) |
| STU-24 | Stay in touch with people I met on a trip | Cerchia | Should | Defined | STU-RIC-04 (Riccardo) |
| STU-25 | Plan again with the people I clicked with | Cerchia | Could | New idea | STU-GIU-04 (Giuli) |

**Flow: Profile**

#### STU-01 · Find people who want the same kind of trip

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-17`, `F-STU-18`
- **Sources:** STU-CAM-01 (Camila)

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

**Flow: Find plans**

#### STU-02 · Find a group going to a place I want to visit

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-09`
- **Sources:** STU-MEL-02 (Melis)

**Story**
As a Student,
I want to find a group that is going to a place I dream of visiting,
so that I can go there with the right people instead of alone or not at all.

**Acceptance criteria**
1. Given I want to visit a city, when I filter the plans feed by that city, then I see the trips going there.
2. Given I open a trip, when people from my Cerchia are going, then I see their names first.
3. Given nobody from my Cerchia is going, when I open the trip, then I see the Organizer and the people who joined, with their interests.

**Notes and questions**
- Overlap: criteria 2 and 3 are close to `STU-07` (who is going). See "Overlaps to check" in section 5.

#### STU-03 · Save travel inspiration to my Ci sto library in one click

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-07`
- **Sources:** STU-AMB-01 (Amber)

**Story**
As a Student,
I want to save Reels, TikToks and YouTube Shorts to my Ci sto travel library in one click, and browse the libraries of creators and other Students,
so that my inspiration turns into recommendations I trust and real trips I can join.

**Acceptance criteria**
1. Given I am watching a Reel, TikTok or YouTube Short, when I tap "Share" and then "Ci sto", then the video is saved as a card in my travel library, with the place it is about.
2. Given my library has saved places in Amsterdam, when I open my Amsterdam folder, then I see Ci sto plans in Amsterdam that match my saved places.
3. Given a creator has a Ci sto trip collection, when I open their profile, then I see their saved places and trips, and each paid link is marked "Creator link".
4. Given another Student has a public travel library, when I open their profile, then I see their travel interests and saved places.
5. Given the app cannot find a place in a video, when I save it, then I see "We couldn't find the place" and I can add it by hand.

**Notes and questions**
- Creator collections work like LTK, but for trips: creators share their own Ci sto trips and places, with affiliate links.
- Is a travel library public or private by default?
- How do creators earn from their links, and who pays them: Ci sto or the Partner?

#### STU-04 · Find people with my interests

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-04-A`, `STU-04-B`, `STU-04-C` (section 4)
- **Friction:** `F-STU-15`
- **Sources:** STU-ELE-03 (Elena)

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

#### STU-05 · Find plans in a language I want to practise

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** `STU-05-A`, `STU-05-B`, `STU-05-C` (section 4)
- **Friction:** `F-STU-08`
- **Sources:** STU-ELE-04 (Elena)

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

#### STU-06 · Find and join local experiences on my own

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** `STU-06-A`, `STU-06-B`, `STU-06-C` (section 4)
- **Friction:** `F-STU-23`
- **Sources:** STU-RIC-03 (Riccardo)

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

**Flow: Join a plan**

#### STU-07 · See who is going on a plan before I say "Ci sto"

- **User:** Student
- **Status:** Status conflict: `Defined` (STU-GIU-01, Giuli) / `New idea` (STU-PIE-01, Pieter). See C-06.
- **Priority:** Must
- **Screen:** `STU-07` (section 4)
- **Friction:** `F-STU-09`
- **Sources:** STU-GIU-01 (Giuli), STU-PIE-01 (Pieter)

**Story**
As a Student,
I want to see who is going on a plan, and who from my Cerchia, before I join,
so that I can judge the group, not only the activity, and say "Ci sto" knowing I will not be alone.

**Acceptance criteria**
1. Given people from my Cerchia joined the plan, when I open the plan, then I see their names and photos first, marked as part of my Cerchia. (STU-GIU-01 #1, STU-PIE-01 #2)
2. Given I open the plan, when I look at the plan page, then I see how many people have joined, with their profile photos and names. (STU-PIE-01 #1)
3. Given nobody from my Cerchia joined, when I open the plan, then I see how many people are going and "Nobody from your Cerchia yet". (STU-GIU-01 #2)
4. Given I tap a person who joined, when their profile opens, then I see their profile and the interests we share. (STU-GIU-01 #3, STU-PIE-01 #3)
5. Given nobody has joined yet, when I open the plan, then I see "Be the first to join" and the Organizer's profile. (STU-PIE-01 #4)

**Notes and questions**
- Can a person hide that they joined a plan? (Giuli)
- Can every Student see all participants, or only people from their Cerchia? (privacy) (Pieter)
- Is a participant list part of the Defined plan page? If so, the status becomes `Defined`. (Pieter)
- Persona: Mei (Giuli). Giuli's frame uses the Amsterdam trip; Pieter's criterion 1 also names the Amsterdam trip.
- See C-06 in section 5.

#### STU-08 · Check the program before I join a trip

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** `STU-08-A`, `STU-08-B`, `STU-08-C` (section 4)
- **Friction:** `F-STU-19`
- **Sources:** STU-ELE-02 (Elena)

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

#### STU-09 · Join a trip that is already planned

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-05`
- **Sources:** STU-MEL-01 (Melis)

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
- Overlap: criterion 1 (price) is close to `STU-10`, criterion 3 (who is going) to `STU-07`. See section 5.

#### STU-10 · See the full price before I join

- **User:** Student
- **Status:** Defined
- **Priority:** Must
- **Screen:** `STU-10-A`, `STU-10-B`, `STU-10-C` (section 4)
- **Friction:** `F-STU-06`
- **Sources:** STU-RIC-02 (Riccardo)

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

#### STU-11 · Feel a trip's vibe grow with every person who joins

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-09`
- **Sources:** STU-AMB-02 (Amber)

**Story**
As a Student,
I want each trip to have its own customisable page whose vibe changes as more people join,
so that I can feel what the group is like before I say "Ci sto".

**Acceptance criteria**
1. Given the Organizer customised the trip page, when I open it, then I see the trip's own colours, stickers and cover video at the top.
2. Given people already joined, when I scroll the trip page, then I see their first names, profile photos and interests.
3. Given a new person joins, when I open the trip page, then the trip's colours, stickers and mood tags change slightly to include their interests, and I see "Vibe updated by 1 new person".
4. Given I like the vibe, when I tap "Ci sto", then I see "Request sent".
5. Given nobody joined yet and the page is not customised, when I open it, then I see the standard Ci sto trip page with the dates, price and places.

**Notes and questions**
- Based on our earlier "human frequency" idea: like music in a club that changes with the mood of the people who come in, the trip page changes with the people who join.
- Can people who joined add stickers and photos too, or only the Organizer?

#### STU-12 · Get a reward for saying "Ci sto" now

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-12`, `F-STU-16`
- **Sources:** STU-AMB-03 (Amber)

**Story**
As a Student,
I want to see time-bound rewards for joining a trip now,
so that I get the push I need to commit instead of waiting.

**Acceptance criteria**
1. Given a trip has a live reward, when I open the trip, then I see the reward, for example "Say Ci sto in the next 2 hours: free beer crawl", and a countdown.
2. Given the countdown is still running, when I tap "Ci sto", then I see "Request sent" and the reward is saved in my profile.
3. Given the reward changes, when I open the trip again, then I see the new reward, for example a Ci sto hoodie, 20% off my next trip or a travel buddy.
4. Given the countdown ended, when I open the trip, then I see "This offer ended" and when the next reward starts, if there is one.

**Notes and questions**
- Inspired by BeReal's time-limited prompts: a short window makes people act now.
- Who pays for the rewards: Ci sto, the Organizer or a Partner?
- If my request is declined, do I keep the reward?

#### STU-13 · Find another plan when one doesn't work out

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-13` (section 4)
- **Friction:** `F-STU-11`
- **Sources:** STU-GIU-05 (Giuli)

**Story**
As a Student,
I want to be guided to another plan when my request to join doesn't go through,
so that one no doesn't make me give up on Ci sto.

**Acceptance criteria**
1. Given my request to join doesn't go through, when I open the plan, then I see a warm message that never uses words like "declined" or "rejected" and never says the group is closed.
2. Given my request to join doesn't go through, when I read the message, then I see open plans like this one that I can join, with people from my Cerchia first if there are any.
3. Given a plan is "Cerchia only" and I am not in that Cerchia, when I browse the feed, then I don't see it, so I can't be turned away.
4. Given several of my requests didn't go through and I have no Cerchia yet, when I open the feed, then I see first the plans that welcome newcomers, like the ones Tomás organises.

**Notes and questions**
- Extreme case: a Student who is turned away many times and never builds a Cerchia. The challenge is how the no is said: a cold "declined" breaks the Ci sto promise. The exact words are an open question. Retention risk: a rejected Student may leave the app. Pairs with ORG-GIU-03 (Lorenzo).
- Persona: Madison (Giuli).

#### STU-14 · Get a personal plan to save for the trip

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-02`
- **Sources:** STU-AMB-04 (Amber)

**Story**
As a Student,
I want personal ideas on how to save for a trip I like,
so that I know I can afford it and the trip feels worth it.

**Acceptance criteria**
1. Given I like a trip, when I tap "Save for this trip", then I see its price and how much I need to save each week until the trip.
2. Given I add my habits and their monthly cost, for example a streaming subscription or lunch out, when I open my saving plan, then I see tips like "Pause Netflix for 2 months" with the amount each tip saves.
3. Given I mark a tip as done, when I open my saving plan, then my progress bar goes up by that amount.
4. Given I saved enough for the trip, when I open my saving plan, then I see "You're ready" and the "Ci sto" button.

**Notes and questions**
- The amounts come from what the Student enters. Ci sto does not see bank accounts.

**Flow: Recommendations**

#### STU-15 · See trusted local tips for the city of my trip

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-15-A`, `STU-15-B`, `STU-15-C` (section 4)
- **Friction:** `F-STU-07`, `F-STU-22`
- **Sources:** STU-ELE-01 (Elena), STU-MEL-03 (Melis), STU-RIC-01 (Riccardo)

**Story**
As a Student,
I want to see places in the city of my trip that locals and people in my Cerchia recommend,
so that I can live the city like a local and go to places that fit my style, not tourist traps.

**Acceptance criteria**
1. Given I open a trip or plan in a city (Elena: a trip I joined), when I open its tips, then I see places, for example to eat and go out, with the name of the person who recommends each one. The section is called "Tips from locals" (Elena) or "Local tips" (Riccardo): see C-05. (STU-ELE-01 #1, STU-RIC-01 #1, STU-MEL-03 #1)
2. Given a person in my Cerchia recommends a place, when I see the list, then their tip is at the top with the label "From your Cerchia". (STU-RIC-01 #2, STU-MEL-03 #1)
3. Given I tap a tip, when it opens, then I see the name of the person, why they recommend it (a short comment), a photo and where it is. (STU-ELE-01 #2, STU-MEL-03 #2)
4. Given nobody in my Cerchia has been there, when I open the tips, then I see recommendations from locals, if there are any. (STU-MEL-03 #3)
5. Given nobody recommended places in this city yet, when I open the tips, then I see "No tips from locals yet" (Elena) or "No tips yet for this city" (Riccardo): see C-05. (STU-ELE-01 #3, STU-RIC-01 #3)

**Notes and questions**
- Who counts as a "local": someone who lives in the city, a student who lives there, or someone who went there before? (Elena, Riccardo)
- Can people add short videos too, or only photos? That could be a New idea. (Melis)
- See C-05 in section 5.

#### STU-16 · Get local tips for young people before the trip

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-22`
- **Sources:** STU-CAM-02 (Camila)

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
- Related to `STU-15`, but the tips come from public local sources, not from people. Kept separate.

#### STU-17 · See recommendations from friends with my taste

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-STU-14`
- **Sources:** STU-CAM-03 (Camila)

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

**Flow: Chat and plan changes**

#### STU-18 · See what changed in a plan when I open it

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-18` (section 4)
- **Friction:** `F-STU-03`
- **Sources:** STU-GIU-02 (Giuli)

**Story**
As a Student,
I want to see what changed in a plan the moment I open it,
so that I go to the right place even if I didn't read the chat or get any notification.

**Acceptance criteria**
1. Given I have notifications on, when the Organizer changes the place or the time, then I get a notice with the old and the new detail.
2. Given the place or the time changed since I last opened the plan, when I open it, then I see "Changed" at the top with the old and the new detail.
3. Given I have notifications off, when I open the plan just before I leave, then I see the current place and time first, without reading the chat.
4. Given the change does not work for me, when I tap "Leave plan", then I leave and the Organizer sees it.
5. Given nothing changed, when I open the plan, then I see no change notice.

**Notes and questions**
- Insight from Matteo: a push notification does not reach someone with notifications off. The notice helps who has them on; the plan page must be clear for who doesn't. Today only the Organizer can edit a plan (demo).
- Persona: Matteo (Giuli).
- See C-03 in section 5.

#### STU-19 · Feel welcome in a group where everyone knows each other

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-19` (section 4)
- **Friction:** `F-STU-10`
- **Sources:** STU-GIU-03 (Giuli)

**Story**
As a Student,
I want to be introduced to the group when I join a plan where the others already know each other,
so that I feel welcome before the trip starts.

**Acceptance criteria**
1. Given the Organizer approves me, when I enter the group chat, then the chat shows a welcome with my name and interests.
2. Given I open the plan, when I look at the people going, then I see who else is new to the group.
3. Given nobody has written to me yet, when I open the chat, then I see the Organizer's ice-breaker question at the top.

**Notes and questions**
- Pairs with ORG-GIU-02 (the Organizer helps new people meet the group). Close to STU-GIU-01: there Mei doesn't go; here the Student goes but fears being left out.
- Persona: Clara (Giuli).

#### STU-20 · Decide together with a quick poll

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-20` (section 4)
- **Friction:** `F-STU-21`
- **Sources:** STU-PIE-02 (Pieter)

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
- See C-01 in section 5.

**Flow: During the trip**

#### STU-21 · Follow a route made for my interests

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-21-A`, `STU-21-B`, `STU-21-C` (section 4)
- **Friction:** `F-STU-19`
- **Sources:** STU-ELE-06 (Elena)

**Story**
As a Student,
I want to choose a theme inside a trip, like brutalist buildings, and get a walking route that passes by those places,
so that I see what I care about, even when the group splits up.

**Acceptance criteria**
1. Given I joined a trip, when I choose the theme "Brutalist buildings", then I see a route on the map with the stops in order.
2. Given other people chose the same theme, when I look at the theme, then I see who else chose it, so we can go together.
3. Given I follow the route, when I finish a stop, then I see the next stop and the time on foot.
4. Given there is no route for a theme yet, when I choose it, then I see "No route for this theme yet" and I can suggest a place.

**Notes and questions**
- Where do the stops come from: locals, the Organizer, Partners, or all of them?

**Flow: Costs**

#### STU-22 · Split costs inside the plan

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-22` (section 4)
- **Friction:** `F-STU-24`
- **Sources:** STU-PIE-03 (Pieter)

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
- See C-04 in section 5.

**Flow: Photos**

#### STU-23 · Share the trip photos in one album

- **User:** Student
- **Status:** New idea
- **Priority:** Should
- **Screen:** `STU-23-A`, `STU-23-B`, `STU-23-C` (section 4)
- **Friction:** `F-STU-25`
- **Sources:** STU-ELE-05 (Elena)

**Story**
As a Student,
I want to upload and download all the photos of a trip in one album inside the plan,
so that everyone who joined gets them in full quality, on any phone.

**Acceptance criteria**
1. Given I joined a trip, when I open the trip album, then I see all the photos that people uploaded, newest first.
2. Given I choose photos on my phone, when I tap "Upload photos", then they show in the album for everyone who joined.
3. Given I open a photo, when I tap "Download", then it saves to my phone in full quality, on iPhone and on Android.
4. Given nobody uploaded photos yet, when I open the album, then I see "No photos yet" and a button to upload.

**Notes and questions**
- How much space does each trip get, and for how long?
- Who can delete a photo: only the person who uploaded it, or the Organizer too?
- Photos of people: how do we ask for their agreement before we share them?

**Flow: Cerchia**

#### STU-24 · Stay in touch with people I met on a trip

- **User:** Student
- **Status:** Defined
- **Priority:** Should
- **Screen:** `STU-24` (section 4)
- **Friction:** `F-STU-26`
- **Sources:** STU-RIC-04 (Riccardo)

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

#### STU-25 · Plan again with the people I clicked with

- **User:** Student
- **Status:** New idea
- **Priority:** Could
- **Screen:** `STU-25-A`, `STU-25-B` (section 4)
- **Friction:** `F-STU-26`
- **Sources:** STU-GIU-04 (Giuli)

**Story**
As a Student,
I want to start a new plan with the people I clicked with on a trip,
so that we meet again without needing someone to be the Organizer.

**Acceptance criteria**
1. Given a trip ended, when I open "Who you met", then I can choose people and tap "Plan something again".
2. Given I tap it, when I add a date and an idea, then a plan draft opens with those people invited.
3. Given someone I invited says "Ci sto", when I open the draft, then I see who is in.
4. Given nobody answers in 3 days, when I open the draft, then I can edit it or delete it.

**Notes and questions**
- Builds on the existing "Who you met" screen. Starting the plan makes Sofía an Organizer: is that OK? (team). Number of days: example, to decide.
- Persona: Sofía (Giuli).

### Organizer

| Final ID | Title | Flow | Priority | Status | Sources |
|---|---|---|---|---|---|
| ORG-01 | Label my trip by what it spends and saves on | Create a plan | Must | New idea | ORG-AMB-01 (Amber) |
| ORG-02 | Keep the program up to date in the app | Create a plan | Must | Defined | ORG-ELE-02 (Elena) |
| ORG-03 | Ask the group's budget before I choose the trip | Create a plan | Should | New idea | ORG-RIC-02 (Riccardo) |
| ORG-04 | See what to book and when | Create a plan | Could | New idea | ORG-CAM-03 (Camila) |
| ORG-05 | Get everyone's OK on the plan | Group input and votes | Must | New idea | ORG-CAM-01 (Camila) |
| ORG-06 | Let the group vote on activities | Group input and votes | Should | New idea | ORG-AMB-02 (Amber) |
| ORG-07 | Know what each person needs | Group input and votes | Should | New idea | ORG-CAM-02 (Camila) |
| ORG-08 | Let the group vote on the program | Group input and votes | Should | New idea | ORG-ELE-01 (Elena) |
| ORG-09 | See the interests of the people who joined | Group input and votes | Should | New idea | ORG-MEL-02 (Melis) |
| ORG-10 | Ask the group for input on the plan | Group input and votes | Should | New idea | ORG-PIE-02 (Pieter) |
| ORG-11 | Let my group propose and vote on activities | Group input and votes | Should | New idea | ORG-RIC-03 (Riccardo) |
| ORG-12 | Know who is really coming | Who is coming and deposits | Must | New idea | ORG-AMB-03 (Amber) |
| ORG-13 | Collect money before booking | Who is coming and deposits | Must | New idea | ORG-PIE-01 (Pieter) |
| ORG-14 | Propose a trip to my group and see who is in | Who is coming and deposits | Must | Defined | ORG-RIC-01 (Riccardo) |
| ORG-15 | Get local tips from my Cerchia and from locals | Recommendations and places | Should | Status conflict | ORG-MEL-01 (Melis), ORG-PIE-03 (Pieter) |
| ORG-16 | Share a list of places with the group | Recommendations and places | Should | New idea | ORG-ELE-03 (Elena) |
| ORG-17 | Add real photos and videos to the places in my plan | Recommendations and places | Could | New idea | ORG-MEL-03 (Melis) |
| ORG-18 | Talk to the group in the plan chat | Chat and plan changes | Must | Defined | ORG-ELE-04 (Elena) |
| ORG-19 | Share a change once and know who is still in | Chat and plan changes | Must | New idea | ORG-GIU-01 (Giuli) |
| ORG-20 | Help new people meet the group before the trip | Chat and plan changes | Should | New idea | ORG-GIU-02 (Giuli) |
| ORG-21 | Decide who can join a plan made for my friends | Chat and plan changes | Should | New idea | ORG-GIU-03 (Giuli) |
| ORG-22 | Split the costs of a trip | Costs | Should | New idea | ORG-ELE-05 (Elena) |
| ORG-23 | Tell Ci sto how a place treated us | Partners | Should | New idea | ORG-GIU-04 (Giuli) |

**Flow: Create a plan**

#### ORG-01 · Label my trip by what it spends and saves on

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-01`
- **Sources:** ORG-AMB-01 (Amber)

**Story**
As an Organizer,
I want to label my trip by what it spends and saves on, for example "Spend on food, save on sights",
so that people with the same budget priorities find and join it, and I do not have to manage everyone's budget by hand.

**Acceptance criteria**
1. Given I am creating a trip, when I pick a spending label or write my own, then I see the label on the trip card and on the trip page.
2. Given I want to offer more than one style, when I split my trip into options, then each option shows its own label and price.
3. Given a Student types "food" in the search bar, when they search, then they see trips with labels about spending on food.
4. Given I added an option without a price, when I tap "Publish", then I see "Add a price to this option" and the trip is not published.

**Notes and questions**
- Ideas for how spending labels could look:
  1. **Ready-made labels:** "Spend on food, save on sights", "Save on transport, sleep in luxury", "Spend on nights out, save on sleep", "Spend on culture, save on food".
  2. **Own label:** the Organizer writes their own.
  3. **Optional split:** the Organizer can split a trip into options with different labels, but does not have to.
  4. **Search by spending:** Students search for what they want to spend on.
  5. **Upfront price:** the full price is visible before anyone taps "Ci sto".
  6. **Early bird:** a lower price for people who join early.

#### ORG-02 · Keep the program up to date in the app

- **User:** Organizer
- **Status:** Defined
- **Priority:** Must
- **Screen:** `ORG-02-A`, `ORG-02-B`, `ORG-02-C` (section 4)
- **Friction:** `F-ORG-17`
- **Sources:** ORG-ELE-02 (Elena)

**Story**
As an Organizer,
I want to write and change the trip program inside the app,
so that the group always sees the latest version and I do not send a new PDF.

**Acceptance criteria**
1. Given I manage a trip, when I add an activity with a day, a time and a place, then it shows in the program.
2. Given I change the time of an activity, when I save, then people who joined see "Program updated" on the trip.
3. Given I add an activity without a day, when I save, then the app asks me for the day.

**Notes and questions**
- See C-03 in section 5.

#### ORG-03 · Ask the group's budget before I choose the trip

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-03-A`, `ORG-03-B`, `ORG-03-C` (section 4)
- **Friction:** `F-ORG-01`
- **Sources:** ORG-RIC-02 (Riccardo)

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

#### ORG-04 · See what to book and when

- **User:** Organizer
- **Status:** New idea
- **Priority:** Could
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-09`
- **Sources:** ORG-CAM-03 (Camila)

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

**Flow: Group input and votes**

#### ORG-05 · Get everyone's OK on the plan

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-08`, `F-ORG-24`
- **Sources:** ORG-CAM-01 (Camila)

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

#### ORG-06 · Let the group vote on activities

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-03`
- **Sources:** ORG-AMB-02 (Amber)

**Story**
As an Organizer who feels insecure that not everyone will like my itinerary,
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
- See C-01 in section 5.

#### ORG-07 · Know what each person needs

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-08`
- **Sources:** ORG-CAM-02 (Camila)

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

#### ORG-08 · Let the group vote on the program

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-08-A`, `ORG-08-B` (section 4)
- **Friction:** `F-ORG-02`
- **Sources:** ORG-ELE-01 (Elena)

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
- See C-01 in section 5.

#### ORG-09 · See the interests of the people who joined

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-12`
- **Sources:** ORG-MEL-02 (Melis)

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

#### ORG-10 · Ask the group for input on the plan

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-10` (section 4)
- **Friction:** `F-ORG-02`
- **Sources:** ORG-PIE-02 (Pieter)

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
- See C-01 in section 5.

#### ORG-11 · Let my group propose and vote on activities

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-11-A`, `ORG-11-B` (section 4)
- **Friction:** `F-ORG-25`
- **Sources:** ORG-RIC-03 (Riccardo)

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
- See C-01 in section 5.

**Flow: Who is coming and deposits**

#### ORG-12 · Know who is really coming

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-14`
- **Sources:** ORG-AMB-03 (Amber)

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
- See C-02 in section 5.

#### ORG-13 · Collect money before booking

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** `ORG-13` (section 4)
- **Friction:** `F-ORG-05`
- **Sources:** ORG-PIE-01 (Pieter)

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
- See C-02 in section 5.

#### ORG-14 · Propose a trip to my group and see who is in

- **User:** Organizer
- **Status:** Defined
- **Priority:** Must
- **Screen:** `ORG-14-A`, `ORG-14-B` (section 4)
- **Friction:** `F-ORG-04`
- **Sources:** ORG-RIC-01 (Riccardo)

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

**Flow: Recommendations and places**

#### ORG-15 · Get local tips from my Cerchia and from locals

- **User:** Organizer
- **Status:** Status conflict: `New idea` (ORG-MEL-01, Melis) / `Defined` (ORG-PIE-03, Pieter). See C-06.
- **Priority:** Should
- **Screen:** `ORG-15` (section 4)
- **Friction:** `F-ORG-11`, `F-ORG-18`
- **Sources:** ORG-MEL-01 (Melis), ORG-PIE-03 (Pieter)

**Story**
As an Organizer of a trip to a city I do not know,
I want to get tips from locals and from people in my Cerchia who have been there,
so that I plan with real advice, not only Google reviews, and we go to the good neighbourhoods, not only the touristy centre.

**Acceptance criteria**
1. Given I create a plan for a city, when I open the recommendations, then I see tips from locals and from people in my Cerchia who know the city. (ORG-PIE-03 #1)
2. Given I create a trip to a city, when I tap "Ask for tips", then the people in my Cerchia who have been there get my question, even if they do not join, and I see each answer in my trip with the person's name. (ORG-MEL-01 #1, #2; ORG-PIE-03 #2)
3. Given I like a tip, when I add it to the plan, then participants see it on the plan page with the name of who recommended it. (ORG-PIE-03 #3)
4. Given there are no tips for this city, when I open the recommendations, then I see "No tips yet" and an option to ask my Cerchia. (ORG-PIE-03 #4)
5. Given nobody in my Cerchia has been there, when I tap "Ask for tips", then the app tells me and shows tips from locals, if there are any. (ORG-MEL-01 #3)

**Notes and questions**
- How does the app know who has been to a city: from past trips in Ci sto, or because people say so? (Melis)
- Pieter set the status to Defined because recommendations from locals already exist, and wrote that asking a non-participant for tips may be a New idea. (Pieter)
- See C-06 in section 5.

#### ORG-16 · Share a list of places with the group

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-16-A`, `ORG-16-B` (section 4)
- **Friction:** `F-ORG-20`
- **Sources:** ORG-ELE-03 (Elena)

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

#### ORG-17 · Add real photos and videos to the places in my plan

- **User:** Organizer
- **Status:** New idea
- **Priority:** Could
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-ORG-10`
- **Sources:** ORG-MEL-03 (Melis)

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

**Flow: Chat and plan changes**

#### ORG-18 · Talk to the group in the plan chat

- **User:** Organizer
- **Status:** Defined
- **Priority:** Must
- **Screen:** `ORG-18` (section 4)
- **Friction:** `F-ORG-20`
- **Sources:** ORG-ELE-04 (Elena)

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

#### ORG-19 · Share a change once and know who is still in

- **User:** Organizer
- **Status:** New idea
- **Priority:** Must
- **Screen:** `ORG-19-A`, `ORG-19-B` (section 4)
- **Friction:** `F-ORG-21`
- **Sources:** ORG-GIU-01 (Giuli)

**Story**
As an Organizer,
I want to post a change once and have the app make sure everyone sees it,
so that I don't have to chase each person.

**Acceptance criteria**
1. Given my plan is live, when I change the place or the time and save, then the change shows at the top of the plan for everyone who joined, and as a notice for those with notifications on.
2. Given the change is big (date or place), when I save it, then everyone who joined is asked "Still in?" the next time they open the plan.
3. Given people answer, when I open my plan, then I see who confirmed, without writing to anyone.
4. Given I delete the place, when I save, then the app asks me for a new place.

**Notes and questions**
- Pairs with STU-GIU-02 (Matteo): Chiara posts once, Matteo sees it when he opens the plan. Today "Edit plan" exists but tells nobody.
- Persona: Chiara (Giuli).
- See C-03 in section 5.

#### ORG-20 · Help new people meet the group before the trip

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-20` (section 4)
- **Friction:** `F-ORG-19`
- **Sources:** ORG-GIU-02 (Giuli)

**Story**
As an Organizer,
I want the new people in my plan to meet the rest of the group before we leave,
so that they don't stay on the side during the trip.

**Acceptance criteria**
1. Given I approve a new person, when they enter the group chat, then the chat shows a welcome with their name and interests.
2. Given some people know nobody in the group, when I open my plan, then I see who they are.
3. Given the trip is in a few days, when I create a meetup linked to the plan (for example an aperitivo), then everyone who joined sees it and can say "Ci sto".
4. Given I post an ice-breaker question, when people open the chat, then they see it pinned at the top.

**Notes and questions**
- Pairs with STU-GIU-03 (Clara). The pre-trip meetup could happen at a Partner's place. The design system already has an ice-breaker card.
- Persona: Tomás (Giuli).

#### ORG-21 · Decide who can join a plan made for my friends

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-21` (section 4)
- **Friction:** `F-ORG-15`
- **Sources:** ORG-GIU-03 (Giuli)

**Story**
As an Organizer,
I want to choose who can see and join a plan I made for my friends,
so that I don't have to turn strangers away one by one.

**Acceptance criteria**
1. Given I create a plan, when I set it to "Cerchia only", then only people in my Cerchia can see it and say "Ci sto".
2. Given a person asks to join, when I open the request, then I can approve it or decline it.
3. Given I decline a request, when I confirm, then the app sends the person a kind message for me.

**Notes and questions**
- Approving requests is Defined. "Cerchia only" plans are a New idea. Pairs with STU-GIU-05 (the Student who gets the no). Tension with Ci sto's goal of opening groups: team.
- Persona: Lorenzo (Giuli).

**Flow: Costs**

#### ORG-22 · Split the costs of a trip

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-22-A`, `ORG-22-B`, `ORG-22-C` (section 4)
- **Friction:** `F-ORG-26`
- **Sources:** ORG-ELE-05 (Elena)

**Story**
As an Organizer,
I want to add the shared costs of a trip and split them between the people who joined,
so that I do not have to chase each person for money after the trip.

**Acceptance criteria**
1. Given I manage a trip, when I add a cost with an amount, a description and the people who share it, then the app splits it equally between them.
2. Given costs are split, when a person who joined opens "Costs", then they see how much they owe and to whom.
3. Given a person has paid, when they mark their share as paid, then I see it as paid.
4. Given I add a cost without an amount, when I save, then the app asks me for the amount.

**Notes and questions**
- Does the money move inside Ci sto, or do people only keep track here?
- Can every person who joined add a cost, or only the Organizer?
- See C-04 in section 5.

**Flow: Partners**

#### ORG-23 · Tell Ci sto how a place treated us

- **User:** Organizer
- **Status:** New idea
- **Priority:** Should
- **Screen:** `ORG-23` (section 4)
- **Friction:** `F-ORG-22`
- **Sources:** ORG-GIU-04 (Giuli)

**Story**
As an Organizer,
I want to report and review how a Partner treated my group,
so that Ci sto can act on it and other groups know what to expect before they go.

**Acceptance criteria**
1. Given my plan at a Partner has ended, when I open the plan, then I can rate how the Partner welcomed us in one tap, and a written review is optional.
2. Given a Partner treated us badly, when I tap Report a problem, then I can tell Ci sto privately what happened, during or after the plan.
3. Given other Organizers choose a Partner, when they open its page, then they see the rating and reviews from student groups.
4. Given the Partner chose to review our group too, when I open the plan, then I see its review.

**Notes and questions**
- Responsibility is shared: the Partner sets house rules (PAR-GIU-01) and the group reviews how it was welcomed. Reviews go both ways and are optional for both sides (some people won't bother): rating in one tap, comment only if you want. Close to Camila's PAR-CAM-01 (verified groups).
- Persona: Nico (Giuli).
- See C-09 in section 5.

### Partner

| Final ID | Title | Flow | Priority | Status | Sources |
|---|---|---|---|---|---|
| PAR-01 | Show my place to international student groups | Sign up and profile | Could | Defined | PAR-ELE-03 (Elena) |
| PAR-02 | Make an offer for a student group and see who joins | Partner offers | Must | Defined | PAR-MEL-02 (Melis) |
| PAR-03 | Publish a group offer for students | Partner offers | Should | Defined | PAR-ELE-01 (Elena), PAR-RIC-02 (Riccardo) |
| PAR-04 | Be part of plans at home | Partner offers | Could | New idea | PAR-GIU-03 (Giuli) |
| PAR-05 | Make sure the group shows up | Bookings | Should | New idea | PAR-CAM-03 (Camila) |
| PAR-06 | Receive group bookings before the day | Bookings | Should | New idea | PAR-ELE-02 (Elena) |
| PAR-07 | Handle many group requests without chaos | Bookings | Should | New idea | PAR-GIU-02 (Giuli) |
| PAR-08 | Know that a student group has paid a deposit | Bookings | Priority conflict | New idea | PAR-MEL-01 (Melis) |
| PAR-09 | See how many students confirmed and paid | Bookings | Priority conflict | New idea | PAR-RIC-03 (Riccardo) |
| PAR-10 | See trust scores both ways before a booking | Trust before a booking | Priority conflict | New idea | PAR-AMB-01 (Amber) |
| PAR-11 | Know the group is verified | Trust before a booking | Priority conflict | New idea | PAR-CAM-01 (Camila) |
| PAR-12 | Check a group before accepting a booking | Trust before a booking | Priority conflict | New idea | PAR-PIE-01 (Pieter) |
| PAR-13 | Set house rules and rate the group after the stay | House rules | Priority conflict | New idea | PAR-AMB-03 (Amber) |
| PAR-14 | Set my house rules before a group comes | House rules | Priority conflict | New idea | PAR-GIU-01 (Giuli) |
| PAR-15 | Set group size and house rules | House rules | Priority conflict | New idea | PAR-PIE-02 (Pieter) |
| PAR-16 | Invite students to come back | After the stay | Could | New idea | PAR-MEL-03 (Melis) |
| PAR-17 | Get recommended by students who came | After the stay | Priority conflict | Status conflict | PAR-CAM-02 (Camila), PAR-RIC-01 (Riccardo) |
| PAR-18 | Rate a group after their stay | After the stay | Priority conflict | New idea | PAR-PIE-03 (Pieter) |
| PAR-19 | Join the Ci sto Partner Convent | Partner community | Should | New idea | PAR-AMB-02 (Amber) |

**Flow: Sign up and profile**

#### PAR-01 · Show my place to international student groups

- **User:** Partner
- **Status:** Defined
- **Priority:** Could
- **Screen:** `PAR-01-A`, `PAR-01-B` (section 4)
- **Friction:** `F-PAR-04`
- **Sources:** PAR-ELE-03 (Elena)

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

**Flow: Partner offers**

#### PAR-02 · Make an offer for a student group and see who joins

- **User:** Partner
- **Status:** Defined
- **Priority:** Must
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-09`
- **Sources:** PAR-MEL-02 (Melis)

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
- See C-06 in section 5.

#### PAR-03 · Publish a group offer for students

- **User:** Partner
- **Status:** Defined
- **Priority:** Should
- **Screen:** `PAR-03-A`, `PAR-03-B`, `PAR-03-C` (section 4)
- **Friction:** `F-PAR-01`, `F-PAR-05`
- **Sources:** PAR-ELE-01 (Elena), PAR-RIC-02 (Riccardo)

**Story**
As a Partner,
I want to publish an offer for student groups on the days I choose, with a group price,
so that I fill my empty places on quiet days and compete on price only when a whole group comes.

**Acceptance criteria**
1. Given I am logged in as a Partner, when I fill in the offer (title, the days or dates, a discount or a price per person, and the minimum group size), then I see a preview of the offer as students will see it. (PAR-ELE-01 #1, PAR-RIC-02 #1)
2. Given my offer is ready, when I tap "Publish", then it shows in my list of active offers. (PAR-ELE-01 #2, PAR-RIC-02 #2)
3. Given I did not choose any day, when I tap "Publish", then I see "Choose the days of your offer" and the offer is not published. (PAR-ELE-01 #3)
4. Given I did not set a minimum group size, when I tap "Publish", then I see "Add the minimum group size" and the offer is not published. (PAR-RIC-02 #3)

**Notes and questions**
- Elena's offer has a discount; Riccardo's has a price per person. Criterion 1 keeps both. The team can choose one later.
- What discount and minimum group size make sense for a restaurant? To check with Partners. (Elena)
- Who checks that the group price is really lower than the normal price? (Riccardo)

#### PAR-04 · Be part of plans at home

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** `PAR-04` (section 4)
- **Friction:** `F-PAR-07`
- **Sources:** PAR-GIU-03 (Giuli)

**Story**
As a Partner,
I want to offer a kit for plans at home, like board games to rent or an aperitivo box,
so that I earn from plans that don't happen at my place.

**Acceptance criteria**
1. Given I have a Partner account, when I create a home kit with what is included and a price, then Organizers can add it to a plan at home.
2. Given an Organizer adds my kit, when the plan is confirmed, then I get the date, the area and the number of people.
3. Given a rented game is not back, when the return date passes, then the Organizer gets a reminder.

**Notes and questions**
- Comes from your notes: many students don't have a big home and meet with board games. Delivery and home address privacy: team.
- Persona: Board-game café (Giuli).

**Flow: Bookings**

#### PAR-05 · Make sure the group shows up

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-09`, `F-PAR-13`
- **Sources:** PAR-CAM-03 (Camila)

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
- See C-09 in section 5.

#### PAR-06 · Receive group bookings before the day

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** `PAR-06-A`, `PAR-06-B` (section 4)
- **Friction:** `F-PAR-02`, `F-PAR-03`
- **Sources:** PAR-ELE-02 (Elena)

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
- See C-10 in section 5.

#### PAR-07 · Handle many group requests without chaos

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** `PAR-07` (section 4)
- **Friction:** `F-PAR-06`
- **Sources:** PAR-GIU-02 (Giuli)

**Story**
As a Partner,
I want to set how many groups I can host and see all requests in one calendar,
so that a sudden wave of requests doesn't overwhelm me.

**Acceptance criteria**
1. Given I set a capacity for each evening, when that capacity is full, then new requests for that evening go to a waiting list.
2. Given two requests overlap, when I open my calendar, then I see them side by side and choose.
3. Given I can't host more this week, when I pause new requests, then my offer shows "Full this week".

**Notes and questions**
- Waiting lists already exist for Organizers (Cancel plan messages the waiting list). Same idea for Partners.
- Persona: Viral place (Giuli).

#### PAR-08 · Know that a student group has paid a deposit

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Must (PAR-MEL-01, Melis). Other version: Could (PAR-RIC-03, Riccardo). See C-10.
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-10`
- **Sources:** PAR-MEL-01 (Melis)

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
- See C-10 in section 5.

#### PAR-09 · See how many students confirmed and paid

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Could (PAR-RIC-03, Riccardo). Other version: Must (PAR-MEL-01, Melis). See C-10.
- **Screen:** `PAR-09-A`, `PAR-09-B` (section 4)
- **Friction:** `F-PAR-09`
- **Sources:** PAR-RIC-03 (Riccardo)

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
- See C-10 in section 5.

**Flow: Trust before a booking**

#### PAR-10 · See trust scores both ways before a booking

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Must (PAR-AMB-01, Amber). Other versions: Should (PAR-CAM-01, Camila), Must (PAR-PIE-01, Pieter). See C-07.
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-08`, `F-PAR-09`
- **Sources:** PAR-AMB-01 (Amber)

**Story**
As a Partner,
I want to see a group's trust score before I accept it, and earn my own score from how well I host groups,
so that I lower the risk of damage and broken house rules, and students trust me too.

**Acceptance criteria**
1. Given a group asks to book, when I open the request, then I see the group's total trust score, the number of people and the Organizer's name.
2. Given a member lost points on a past trip, when I tap the group's score, then I see how many members have minus points.
3. Given a member has 3 strikes, when the group asks to book, then I see that this member is suspended and is not part of the booking.
4. Given the group is new and has no score yet, when I open the request, then I see "New group, no score yet" and the deposit they paid.
5. Given a group rated my stay, when I open my Partner profile, then I see my new Partner score, which students also see.

**Notes and questions**
- Ideas for the strike rules: a Student who loses points cannot join a new trip for one month, and after 3 strikes they are suspended for a while.
- The group score works as a promise to the Partner that the group will behave.
- Students see their own points. Do other Students see them too?
- See C-07 in section 5.

#### PAR-11 · Know the group is verified

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Should (PAR-CAM-01, Camila). Other versions: Must (PAR-AMB-01, Amber), Must (PAR-PIE-01, Pieter). See C-07.
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-08`, `F-PAR-15`
- **Sources:** PAR-CAM-01 (Camila)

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
- See C-07 in section 5.

#### PAR-12 · Check a group before accepting a booking

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Must (PAR-PIE-01, Pieter). Other versions: Must (PAR-AMB-01, Amber), Should (PAR-CAM-01, Camila). See C-07.
- **Screen:** `PAR-12` (section 4)
- **Friction:** `F-PAR-08`, `F-PAR-09`
- **Sources:** PAR-PIE-01 (Pieter)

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
- See C-07 in section 5.

**Flow: House rules**

#### PAR-13 · Set house rules and rate the group after the stay

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Should (PAR-AMB-03, Amber). Other versions: Must (PAR-GIU-01, Giuli), Should (PAR-PIE-02, Pieter); for the rating part, Could (PAR-PIE-03, Pieter). See C-08 and C-09.
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-12`
- **Sources:** PAR-AMB-03 (Amber)

**Story**
As a Partner,
I want every member of a group to accept my house rules before the stay, and to rate the group after it,
so that the group knows the rules and takes care of the place even when nobody supervises them.

**Acceptance criteria**
1. Given I wrote my house rules (curfew, alcohol, smoking, occupancy and safety), when a group books, then each member sees the rules and must tap "I accept" before the booking is confirmed.
2. Given a member has not accepted the rules, when I open the booking, then I see their name under "Rules not accepted yet".
3. Given the stay is over, when I rate the group and mark a broken rule, then the members who broke it lose points and get a strike on their profile.
4. Given the group followed all rules, when I rate it, then the group's trust score goes up.

**Notes and questions**
- The points and strikes feed the trust scores in PAR-AMB-01.
- Who checks that a Partner's rating is fair? Can a Student answer a rating?
- See C-08, C-09 in section 5.

#### PAR-14 · Set my house rules before a group comes

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Must (PAR-GIU-01, Giuli). Other versions: Should (PAR-AMB-03, Amber), Should (PAR-PIE-02, Pieter). See C-08.
- **Screen:** `PAR-14` (section 4)
- **Friction:** `F-PAR-08`
- **Sources:** PAR-GIU-01 (Giuli)

**Story**
As a Partner,
I want groups to accept my house rules and to see who is coming before I accept a plan,
so that I can welcome students without fearing for my place.

**Acceptance criteria**
1. Given I set house rules (noise, closing time, maximum group size), when an Organizer picks my place, then they must accept the rules before sending the request.
2. Given a request arrives, when I open it, then I see the group size and that everyone is a verified student.
3. Given a group broke my rules, when the plan ends, then I can report it.

**Notes and questions**
- Verified students (university email), reports and community rules are Defined. House rules per Partner are a New idea. Close to Camila's PAR-CAM-01 (know the group is verified): mention it for the synthesis.
- Persona: Small bar (Giuli).
- See C-08 in section 5.

#### PAR-15 · Set group size and house rules

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Should (PAR-PIE-02, Pieter). Other versions: Should (PAR-AMB-03, Amber), Must (PAR-GIU-01, Giuli). See C-08.
- **Screen:** `PAR-15` (section 4)
- **Friction:** `F-PAR-11`
- **Sources:** PAR-PIE-02 (Pieter)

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
- See C-08 in section 5.

**Flow: After the stay**

#### PAR-16 · Invite students to come back

- **User:** Partner
- **Status:** New idea
- **Priority:** Could
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-14`
- **Sources:** PAR-MEL-03 (Melis)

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

#### PAR-17 · Get recommended by students who came

- **User:** Partner
- **Status:** Status conflict: `New idea` (PAR-CAM-02, Camila) / `Defined` (PAR-RIC-01, Riccardo). See C-06.
- **Priority:** Priority conflict: Could (PAR-CAM-02, Camila) / Should (PAR-RIC-01, Riccardo). See C-11.
- **Screen:** `PAR-17-A`, `PAR-17-B` (section 4)
- **Friction:** `F-PAR-04`, `F-PAR-13`
- **Sources:** PAR-CAM-02 (Camila), PAR-RIC-01 (Riccardo)

**Story**
As a Partner,
I want students who came to my place to recommend it on Ci sto,
so that new students and groups find me and trust me, even if I am not first on search results, AI assistants or Booking.

**Acceptance criteria**
1. Given a group came to my place through Ci sto and finished its trip, when they rate or recommend my place, then the recommendation shows on my business profile. (PAR-RIC-01 #1, PAR-CAM-02 #1)
2. Given I have recommendations, when I open my profile, then I see how many students recommend my place. (PAR-RIC-01 #2)
3. Given a Student looks for a place in Amsterdam, when a friend from their Cerchia recommended mine, then they see that recommendation first. (PAR-CAM-02 #2)
4. Given nobody recommended my place yet, when I open my profile, then I see "No recommendations yet" and a tip on how to get them. (PAR-RIC-01 #3)

**Notes and questions**
- Can a Partner answer a recommendation? (Riccardo)
- See C-06, C-11 in section 5.

#### PAR-18 · Rate a group after their stay

- **User:** Partner
- **Status:** New idea
- **Priority:** Priority conflict. This version: Could (PAR-PIE-03, Pieter). Other version: Should (PAR-AMB-03, Amber, which also rates the group after the stay). See C-09.
- **Screen:** `PAR-18` (section 4)
- **Friction:** `F-PAR-08`
- **Sources:** PAR-PIE-03 (Pieter)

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
- See C-09 in section 5.

**Flow: Partner community**

#### PAR-19 · Join the Ci sto Partner Convent

- **User:** Partner
- **Status:** New idea
- **Priority:** Should
- **Screen:** None yet (no frame delivered)
- **Friction:** `F-PAR-01`
- **Sources:** PAR-AMB-02 (Amber)

**Story**
As a Partner,
I want to join the Ci sto Partner Convent and meet the Ci sto team and other Partners,
so that I learn how the trust system and the booking platform work and get new business in low season.

**Acceptance criteria**
1. Given I have a Partner account, when I open "Partner Convent", then I see the next Convent event, its city and date, and a "Join" button.
2. Given I joined the Convent, when I open it, then I see the other Partners in my city, the Convent board and a short guide to the trust system.
3. Given I have free beds in low season, when I add those dates to my offer, then student groups see my offer for those dates.
4. Given my Partner score is too low, when I open "Partner Convent", then I see the score I need to join.

**Notes and questions**
- Convents could happen in different cities.
- Who sits on the Convent board, and what does a Partner get from it?

## 4. Mockups

One original frame for each screen of each final story, in flow order. Other authors' frames for the same screen are listed as alternatives. Nothing is redrawn. 42 of 67 final stories have at least one frame; 25 have none yet.

- Elena's frames are in Figma: https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU (page "Mockups").
- Giuli's, Riccardo's and Pieter's frames are PNG files in their folders.
- Riccardo's early drafts: https://www.figma.com/design/38LjMSzpkyv76I3WK9DIMk. His presentation for 3 December (PDF): https://drive.google.com/file/d/1Np2w4j9vavN4433Ou_kQFffoRlG5EYkx/view?usp=sharing
- Giuli's Figma file is private for now.
- Elena's brand proposal (not approved, not part of the design system) is on the page "Brand proposal" of her Figma file.

| Final story | Screen | Frame | Author | Shows | Alternatives |
|---|---|---|---|---|---|
| STU-01 | — | None yet | Camila | No frame delivered | — |
| STU-02 | — | None yet | Melis | No frame delivered | — |
| STU-03 | — | None yet | Amber | No frame delivered | — |
| STU-04 | `STU-04-A` | [STU-ELE-03-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-284) | Elena | AC1 | — |
| STU-04 | `STU-04-B` | [STU-ELE-03-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-331) | Elena | AC2 | — |
| STU-04 | `STU-04-C` | [STU-ELE-03-C (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-375) | Elena | AC3, no interests yet | — |
| STU-05 | `STU-05-A` | [STU-ELE-04-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-423) | Elena | AC1 | — |
| STU-05 | `STU-05-B` | [STU-ELE-04-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-470) | Elena | AC2 | — |
| STU-05 | `STU-05-C` | [STU-ELE-04-C (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-512) | Elena | AC3, empty state | — |
| STU-06 | `STU-06-A` | [STU-RIC-03-A.png](../riccardo/STU-RIC-03-A.png) | Riccardo | Experience page with a Cerchia review | — |
| STU-06 | `STU-06-B` | [STU-RIC-03-B.png](../riccardo/STU-RIC-03-B.png) | Riccardo | Request sent | — |
| STU-06 | `STU-06-C` | [STU-RIC-03-C.png](../riccardo/STU-RIC-03-C.png) | Riccardo | New on Ci sto, no reviews | — |
| STU-07 | `STU-07` | [STU-GIU-01.png](../giuli/STU-GIU-01.png) | Giuli | People from the Cerchia first; tap a name to see the profile (Giuli: AC1 and AC3 of STU-GIU-01) | [STU-PIE-01.png](../pieter/STU-PIE-01.png) (Pieter) |
| STU-08 | `STU-08-A` | [STU-ELE-02-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-149) | Elena | AC1, program day by day | — |
| STU-08 | `STU-08-B` | [STU-ELE-02-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-196) | Elena | AC2, request sent | — |
| STU-08 | `STU-08-C` | [STU-ELE-02-C (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-243) | Elena | AC3, no program yet | — |
| STU-09 | — | None yet | Melis | No frame delivered | — |
| STU-10 | `STU-10-A` | [STU-RIC-02-A.png](../riccardo/STU-RIC-02-A.png) | Riccardo | Trip page, total price above "Ci sto" | — |
| STU-10 | `STU-10-B` | [STU-RIC-02-B.png](../riccardo/STU-RIC-02-B.png) | Riccardo | Price details: included and not included | — |
| STU-10 | `STU-10-C` | [STU-RIC-02-C.png](../riccardo/STU-RIC-02-C.png) | Riccardo | Price to be confirmed | — |
| STU-11 | — | None yet | Amber | No frame delivered | — |
| STU-12 | — | None yet | Amber | No frame delivered | — |
| STU-13 | `STU-13` | [STU-GIU-05.png](../giuli/STU-GIU-05.png) | Giuli | Warm message and open plans like this one | — |
| STU-14 | — | None yet | Amber | No frame delivered | — |
| STU-15 | `STU-15-A` | [STU-ELE-01-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-3) | Elena | List of tips with the name of who recommends each one | [STU-RIC-01-A.png](../riccardo/STU-RIC-01-A.png) (Riccardo) |
| STU-15 | `STU-15-B` | [STU-ELE-01-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-62) | Elena | Tip detail: why and where | — |
| STU-15 | `STU-15-C` | [STU-ELE-01-C (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=3-100) | Elena | Empty state | [STU-RIC-01-B.png](../riccardo/STU-RIC-01-B.png) (Riccardo) |
| STU-16 | — | None yet | Camila | No frame delivered | — |
| STU-17 | — | None yet | Camila | No frame delivered | — |
| STU-18 | `STU-18` | [STU-GIU-02.png](../giuli/STU-GIU-02.png) | Giuli | "Changed" notice and the current place and time first | — |
| STU-19 | `STU-19` | [STU-GIU-03.png](../giuli/STU-GIU-03.png) | Giuli | Group chat with the welcome and the pinned ice-breaker | — |
| STU-20 | `STU-20` | [STU-PIE-02.png](../pieter/STU-PIE-02.png) | Pieter | Poll card inside the group chat | — |
| STU-21 | `STU-21-A` | [STU-ELE-06-A (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC1, AC2, choose a theme | — |
| STU-21 | `STU-21-B` | [STU-ELE-06-B (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC1, AC3, route on the map | — |
| STU-21 | `STU-21-C` | [STU-ELE-06-C (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC4, empty state | — |
| STU-22 | `STU-22` | [STU-PIE-03.png](../pieter/STU-PIE-03.png) | Pieter | Costs per day with my share, tabs for Balance and Settle up | — |
| STU-23 | `STU-23-A` | [STU-ELE-05-A (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC1, AC2 | — |
| STU-23 | `STU-23-B` | [STU-ELE-05-B (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC3, download | — |
| STU-23 | `STU-23-C` | [STU-ELE-05-C (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC4, empty state | — |
| STU-24 | `STU-24` | [STU-RIC-04-A.png](../riccardo/STU-RIC-04-A.png) | Riccardo | Add people from the trip to the Cerchia | — |
| STU-25 | `STU-25-A` | [STU-GIU-04-A.png](../giuli/STU-GIU-04-A.png) | Giuli | "Who you met" with people selected | — |
| STU-25 | `STU-25-B` | [STU-GIU-04-B.png](../giuli/STU-GIU-04-B.png) | Giuli | The plan draft and who is in | — |
| ORG-01 | — | None yet | Amber | No frame delivered | — |
| ORG-02 | `ORG-02-A` | [ORG-ELE-02-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-238) | Elena | AC1, add an activity | — |
| ORG-02 | `ORG-02-B` | [ORG-ELE-02-C (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-330) | Elena | AC2, what people who joined see | — |
| ORG-02 | `ORG-02-C` | [ORG-ELE-02-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-291) | Elena | AC3, missing day | — |
| ORG-03 | `ORG-03-A` | [ORG-RIC-02-B.png](../riccardo/ORG-RIC-02-B.png) | Riccardo | A group member enters their budget | — |
| ORG-03 | `ORG-03-B` | [ORG-RIC-02-A.png](../riccardo/ORG-RIC-02-A.png) | Riccardo | Lowest budget and anonymous answers | — |
| ORG-03 | `ORG-03-C` | [ORG-RIC-02-C.png](../riccardo/ORG-RIC-02-C.png) | Riccardo | Empty state: no answers yet | — |
| ORG-04 | — | None yet | Camila | No frame delivered | — |
| ORG-05 | — | None yet | Camila | No frame delivered | — |
| ORG-06 | — | None yet | Amber | No frame delivered | — |
| ORG-07 | — | None yet | Camila | No frame delivered | — |
| ORG-08 | `ORG-08-A` | [ORG-ELE-01-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-162) | Elena | AC1, AC2, AC3 | — |
| ORG-08 | `ORG-08-B` | [ORG-ELE-01-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-203) | Elena | AC4, no votes yet | — |
| ORG-09 | — | None yet | Melis | No frame delivered | — |
| ORG-10 | `ORG-10` | [ORG-PIE-02.png](../pieter/ORG-PIE-02.png) | Pieter | Group question with results and missing answers | — |
| ORG-11 | `ORG-11-A` | [ORG-RIC-03-A.png](../riccardo/ORG-RIC-03-A.png) | Riccardo | Activities ordered by votes, with who proposed them | — |
| ORG-11 | `ORG-11-B` | [ORG-RIC-03-B.png](../riccardo/ORG-RIC-03-B.png) | Riccardo | Vote open, no ideas yet | — |
| ORG-12 | — | None yet | Amber | No frame delivered | — |
| ORG-13 | `ORG-13` | [ORG-PIE-01.png](../pieter/ORG-PIE-01.png) | Pieter | Deposit overview, who has not paid | — |
| ORG-14 | `ORG-14-A` | [ORG-RIC-01-B.png](../riccardo/ORG-RIC-01-B.png) | Riccardo | Invite friends from the Cerchia | — |
| ORG-14 | `ORG-14-B` | [ORG-RIC-01-A.png](../riccardo/ORG-RIC-01-A.png) | Riccardo | Lists "In", "Not going", "No answer yet", with "Remind" | — |
| ORG-15 | `ORG-15` | [ORG-PIE-03.png](../pieter/ORG-PIE-03.png) | Pieter | Local tips, add to plan, ask the Cerchia | — |
| ORG-16 | `ORG-16-A` | [ORG-ELE-03-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-373) | Elena | AC1, AC2 | — |
| ORG-16 | `ORG-16-B` | [ORG-ELE-03-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-419) | Elena | AC3, empty state | — |
| ORG-17 | — | None yet | Melis | No frame delivered | — |
| ORG-18 | `ORG-18` | [ORG-ELE-04-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-453) | Elena | AC2 (AC1 and AC3 are about who is in the chat) | — |
| ORG-19 | `ORG-19-A` | [ORG-GIU-01-A.png](../giuli/ORG-GIU-01-A.png) | Giuli | Editing a big change | — |
| ORG-19 | `ORG-19-B` | [ORG-GIU-01-B.png](../giuli/ORG-GIU-01-B.png) | Giuli | "Who is still in?" after the change | — |
| ORG-20 | `ORG-20` | [ORG-GIU-02.png](../giuli/ORG-GIU-02.png) | Giuli | New people, linked meetup and ice-breaker | — |
| ORG-21 | `ORG-21` | [ORG-GIU-03.png](../giuli/ORG-GIU-03.png) | Giuli | "Cerchia only" and a request to join | — |
| ORG-22 | `ORG-22-A` | [ORG-ELE-05-A (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC1, AC2 | — |
| ORG-22 | `ORG-22-B` | [ORG-ELE-05-B (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC4, missing amount | — |
| ORG-22 | `ORG-22-C` | [ORG-ELE-05-C (Figma file)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU) | Elena | AC3, paid | — |
| ORG-23 | `ORG-23` | [ORG-GIU-04.png](../giuli/ORG-GIU-04.png) | Giuli | One-tap rating, optional review, private report | — |
| PAR-01 | `PAR-01-A` | [PAR-ELE-03-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-677) | Elena | AC1, AC2 | — |
| PAR-01 | `PAR-01-B` | [PAR-ELE-03-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-721) | Elena | AC3, no photo yet | — |
| PAR-02 | — | None yet | Melis | No frame delivered | — |
| PAR-03 | `PAR-03-A` | [PAR-ELE-01-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-486) | Elena | Offer form with a missing field (Elena: missing days; Riccardo: missing group size) | [PAR-RIC-02-A.png](../riccardo/PAR-RIC-02-A.png) (Riccardo) |
| PAR-03 | `PAR-03-B` | [PAR-ELE-01-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-533) | Elena | Preview as students see it | [PAR-RIC-02-B.png](../riccardo/PAR-RIC-02-B.png) (Riccardo) |
| PAR-03 | `PAR-03-C` | [PAR-ELE-01-C (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-561) | Elena | Active offers | [PAR-RIC-02-C.png](../riccardo/PAR-RIC-02-C.png) (Riccardo) |
| PAR-04 | `PAR-04` | [PAR-GIU-03.png](../giuli/PAR-GIU-03.png) | Giuli | Home kit and bookings | — |
| PAR-05 | — | None yet | Camila | No frame delivered | — |
| PAR-06 | `PAR-06-A` | [PAR-ELE-02-A (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-595) | Elena | AC1, AC2, AC3 | — |
| PAR-06 | `PAR-06-B` | [PAR-ELE-02-B (Figma)](https://www.figma.com/design/1Yjh2jchuQwUoXkScfz2YU/?node-id=4-653) | Elena | AC4, empty state | — |
| PAR-07 | `PAR-07` | [PAR-GIU-02.png](../giuli/PAR-GIU-02.png) | Giuli | Capacity per evening and overlapping requests | — |
| PAR-08 | — | None yet | Melis | No frame delivered | — |
| PAR-09 | `PAR-09-A` | [PAR-RIC-03-A.png](../riccardo/PAR-RIC-03-A.png) | Riccardo | All places paid: "Group confirmed" | — |
| PAR-09 | `PAR-09-B` | [PAR-RIC-03-B.png](../riccardo/PAR-RIC-03-B.png) | Riccardo | "Waiting for payments" | — |
| PAR-10 | — | None yet | Amber | No frame delivered | — |
| PAR-11 | — | None yet | Camila | No frame delivered | — |
| PAR-12 | `PAR-12` | [PAR-PIE-01.png](../pieter/PAR-PIE-01.png) | Pieter | Booking request with group rating | — |
| PAR-13 | — | None yet | Amber | No frame delivered | — |
| PAR-14 | `PAR-14` | [PAR-GIU-01.png](../giuli/PAR-GIU-01.png) | Giuli | House rules and a new request | — |
| PAR-15 | `PAR-15` | [PAR-PIE-02.png](../pieter/PAR-PIE-02.png) | Pieter | Offer with max group size and house rules | — |
| PAR-16 | — | None yet | Melis | No frame delivered | — |
| PAR-17 | `PAR-17-A` | [PAR-RIC-01-A.png](../riccardo/PAR-RIC-01-A.png) | Riccardo | Profile with number of recommendations | — |
| PAR-17 | `PAR-17-B` | [PAR-RIC-01-B.png](../riccardo/PAR-RIC-01-B.png) | Riccardo | Empty state: no recommendations yet | — |
| PAR-18 | `PAR-18` | [PAR-PIE-03.png](../pieter/PAR-PIE-03.png) | Pieter | Rating form after checkout | — |
| PAR-19 | — | None yet | Amber | No frame delivered | — |

## 5. Conflicts

13 conflicts. The synthesis does not choose. For each one: the versions, why it matters and the question for the team. The five with the biggest effect on the next app version come first.

### C-07 · What a Partner sees before accepting a group (priority conflict)

- **Versions:**
  - PAR-AMB-01 (Amber), **Must**, final `PAR-10`: a group trust score, members with minus points, a member with 3 strikes is suspended; a new group shows "New group, no score yet" and the deposit paid; Partners also get their own score.
  - PAR-CAM-01 (Camila), **Should**, final `PAR-11`: how many people come and that all have a verified university email; ratings of the **Organizer** from other Partners; a first trip shows "First trip, no ratings yet".
  - PAR-PIE-01 (Pieter), **Must**, final `PAR-12`: dates, group size, Organizer and participants with their university; ratings of the **group members** from other Partners; "Accept" sends a confirmation; a new group shows "New group".
  - Related: PAR-GIU-01 criterion 2 (Giuli): the group size and that everyone is a verified student. Giuli notes it is close to PAR-CAM-01.
- **Why it matters:** this is the main Partner screen. The versions disagree on who is rated (the group, the Organizer or each member), on strikes, on the words for a new group, and on the priority.
- **Question for the team:** What does a Partner see before saying yes: a score, ratings or only verification? Whose rating is it? Do we use strikes? Must or Should?

### C-08 · House rules (priority conflict)

- **Versions:**
  - PAR-GIU-01 (Giuli), **Must**, final `PAR-14`: the Partner sets rules (noise, closing time, maximum group size); the **Organizer** must accept them before sending the request; after the plan, the Partner can report a group that broke them.
  - PAR-PIE-02 (Pieter), **Should**, final `PAR-15`: maximum group size and rules on the offer; larger groups cannot send a request; the **Organizer** accepts for the whole group; a person who joins later also accepts when they tap "Ci sto".
  - PAR-AMB-03 (Amber), **Should**, final `PAR-13`: **each member** taps "I accept" before the booking is confirmed; the Partner sees "Rules not accepted yet"; after the stay, the Partner rates the group (see C-09).
- **Why it matters:** who accepts (the Organizer for everyone, or each person) and when (before the request, or before the confirmation) change the flow for all three users.
- **Question for the team:** Who accepts the house rules, and when? Must or Should?

### C-10 · Proof that a group will pay (priority conflict)

- **Versions:**
  - PAR-MEL-01 (Melis), **Must**, final `PAR-08`: the request shows group size and deposit paid; the Partner can confirm only when the full deposit is paid; otherwise "Waiting for deposit".
  - PAR-RIC-03 (Riccardo), **Could**, final `PAR-09`: the booking shows confirmed places and paid places; all paid shows "Group confirmed"; fewer paid places than the minimum shows "Waiting for payments".
  - Related: PAR-ELE-02 criterion 2 (Elena), final `PAR-06`: the Partner taps "Confirm" with no payment step.
- **Why it matters:** different rules (full deposit or minimum paid), different words and very different priorities. All depend on the open decision about payments (section 8).
- **Question for the team:** Does a Partner need a payment before confirming? What is the rule and the message? Must, Should or Could?

### C-02 · Deposits before booking (Organizer)

- **Versions:**
  - ORG-AMB-03 (Amber), Must, final `ORG-12`: the Organizer sets a deposit and a deadline; people who paid are "Confirmed"; after the deadline, people who did not pay are "Not confirmed" **and their spot is free for someone else**; when all paid, "All confirmed" and the number of beds to book.
  - ORG-PIE-01 (Pieter), Must, final `ORG-13`: the Organizer sets a deposit and a deadline; an overview shows who paid; at the deadline, people who did not pay **get a reminder** and are marked "Not paid"; when all paid, "Ready to book".
- **Why it matters:** both are agreed `Must`, so the next app version needs one rule and one set of words.
- **Question for the team:** When the deadline passes, does the person lose the spot or get a reminder? Which words? Who holds the money (both authors ask)?

### C-01 · Group vote on activities

- **Versions:**
  - ORG-ELE-01 (Elena), final `ORG-08`: the **Organizer** adds activities as proposals; other Organizers and the group vote; the activity with the most votes moves into the program with "Add to program"; empty state "No votes yet".
  - ORG-AMB-02 (Amber), final `ORG-06`: the Organizer posts a poll with **5 options**; each person picks **up to 3**; "Add top 3 to plan"; empty state "No votes yet" and a button to remind.
  - ORG-RIC-03 (Riccardo), final `ORG-11`: **every member** can add an activity and vote, **in the group chat**; the list shows who proposed each one; empty state "No ideas yet" and a button to remind.
  - Related: ORG-PIE-02 (Pieter), final `ORG-10`, a structured group question (for example "Airbnb or hostel?"), and STU-PIE-02 (Pieter), final `STU-20`, a poll any Student creates in the chat during the trip. Pieter asks if they are one feature.
- **Why it matters:** five stories, four authors, one feature to build. The rules decide who shapes the program. All are `Should`.
- **Question for the team:** Who can propose (only Organizers, or everyone)? How many votes per person? Does the vote live in the chat or in the plan? How does the result enter the program? Is it one feature with the group question and the trip poll?

### C-03 · How a plan change is shown

- **Versions:**
  - ORG-ELE-02 (Elena), Must, final `ORG-02`, criterion 2: after a change, people who joined see "Program updated" on the trip.
  - ORG-GIU-01 (Giuli), Must, final `ORG-19`, and STU-GIU-02 (Giuli), Should, final `STU-18`: the change shows at the top as "Changed", with the old and the new detail, and as a notice for people with notifications on; after a big change (date or place) everyone is asked "Still in?".
- **Why it matters:** both Organizer stories are `Must`. One screen cannot show two different messages.
- **Question for the team:** Which message, and how much detail? Does every change ask "Still in?", or only big ones?

### C-04 · Who adds shared costs

- **Versions:**
  - ORG-ELE-05 (Elena), final `ORG-22`: the **Organizer** adds a cost and the people who share it; each person sees what they owe and to whom; a person marks their share as paid. Elena asks if everyone can add a cost.
  - STU-PIE-03 (Pieter), final `STU-22`: **any Student** adds what they paid and who shares it; a balance shows what each person owes or gets back, and who still has to pay whom after the trip.
- **Why it matters:** one feature, two users. It decides if costs are run by the Organizer or by everyone.
- **Question for the team:** Can every person who joined add a cost? Does the money move inside Ci sto (both authors ask)?

### C-05 · Words for local tips

- **Versions:**
  - STU-ELE-01 (Elena): section "Tips from locals"; empty state "No tips from locals yet".
  - STU-RIC-01 (Riccardo): section "Local tips"; empty state "No tips yet for this city".
  - STU-CAM-02 (Camila), final `STU-16`: section "Where locals go"; empty state "No local tips yet".
  - ORG-PIE-03 (Pieter), final `ORG-15`: empty state "No tips yet".
- **Why it matters:** different words for the same thing in one app. Elena and Riccardo also ask who counts as a "local".
- **Question for the team:** Which name and which empty-state message? Who counts as a local?

### C-06 · Defined or New idea

- **Versions:**
  - `STU-07`: STU-GIU-01 (Giuli) says `Defined`; STU-PIE-01 (Pieter) says `New idea` and asks if the participant list is part of the Defined plan page.
  - `ORG-15`: ORG-PIE-03 (Pieter) says `Defined` (recommendations from locals exist); ORG-MEL-01 (Melis) says `New idea` (ask my Cerchia for tips). Pieter also says asking a non-participant may be a New idea.
  - `PAR-17`: PAR-RIC-01 (Riccardo) says `Defined`; PAR-CAM-02 (Camila) says `New idea`.
  - Minimum group size in offers: PAR-ELE-01 (Elena) and PAR-RIC-02 (Riccardo) include it in `Defined` stories (final `PAR-03`); PAR-MEL-02 (Melis, final `PAR-02`) is `Defined` but Melis notes the minimum "could be a New idea".
- **Why it matters:** the status says if the app already has the feature.
- **Question for Max:** Are the participant list, asking the Cerchia for tips, Partner recommendations from students and a minimum group size part of "What Ci sto already has"?

### C-09 · Rating a group after the stay (priority conflict)

- **Versions:**
  - PAR-PIE-03 (Pieter), **Could**, final `PAR-18`: a rating and a short comment; other Partners see it; the booking closes without a rating after 14 days.
  - PAR-AMB-03 (Amber), **Should**, final `PAR-13`, criteria 3 and 4: members who broke a rule lose points and get a strike; a group that followed the rules gets a higher score.
  - Related: PAR-GIU-01 criterion 3 (Giuli, final `PAR-14`): the Partner can report a group that broke the rules. ORG-GIU-04 criterion 4 (Giuli, final `ORG-23`): the Partner may review the group, and this is optional. PAR-CAM-03 criterion 3 (Camila, final `PAR-05`): a group that did not show up appears in the Organizer's ratings.
- **Why it matters:** who is rated (the group, each member or the Organizer), what the rating is (stars, points and strikes, a report) and the priority. Pieter, Amber and Camila all ask if students can see or answer a rating.
- **Question for the team:** Who is rated, how, and who sees it? Should or Could?

### C-11 · Priority of Partner recommendations

- **Versions:** PAR-RIC-01 (Riccardo) says **Should**; PAR-CAM-02 (Camila) says **Could**. Their criteria fit together, so they are merged into `PAR-17`, marked `Priority conflict`.
- **Question for the team:** Should or Could?

### C-12 · App tabs

- **Versions:**
  - Elena: Students: Plans, Cerchia, Chats, Profile. Partners: Offers, Bookings, Profile.
  - Giuli: Students: Plans, Chats, Cerchia, Profile. Partners: Requests, Calendar, Offers, Profile.
  - Pieter: Students: Plans, Chats, Cerchia, Profile. Partners: Requests, Offers, Chats, Profile.
  - Riccardo: the design system has no Partner tab bar.
- **Why it matters:** the frames do not fit together, and "Bookings" and "Requests" may be two words for the same thing.
- **Question for Max:** Which tabs for Students and for Partners?

### C-13 · Errors in the frames

- **Versions:** Elena shows errors in a blue-tint notice. Riccardo uses a Notice and a 2px ink border. Both say the design system has no error colour.
- **Question for Max:** Do we add an error colour, or which of the two patterns do we use?

### Overlaps to check (not conflicts)

These stories can live together, but the team may want to combine or drop some.

- **Different budgets:** `ORG-01` (spend and save labels, Amber, Must), `ORG-03` (ask everyone's maximum budget, Riccardo, Should) and `ORG-05` (everyone agrees on a budget per person, Camila, Must) answer the same frictions in three ways.
- **The plan page before joining:** `STU-07` (who is going), `STU-08` (program), `STU-09` (dates, price, places, who is going), `STU-10` (full price) and `STU-11` (vibe) all add to one page. `STU-02` criteria 2 and 3 also put the Cerchia first.
- **Welcome for new people:** `STU-19` and `ORG-20` (both Giuli) are two sides of one feature.
- **After the trip:** `STU-24` (Riccardo: "Add people from Amsterdam to your Cerchia") and `STU-25` (Giuli: "Who you met" → "Plan something again") both start when a trip ends.
- **A "no" to a join request:** `ORG-21` (the app sends a kind message) and `STU-13` (warm message and similar plans), both Giuli.
- **Partner offers:** `PAR-02` (an offer on a trip, see how many joined, Melis) and `PAR-03` (a group offer, Elena and Riccardo).
- **A group that shows up:** `PAR-05` (cancel deadline, Camila) and `PAR-08`, `PAR-09` (payments).
- **Photos:** `STU-23` (trip album, Elena) and `ORG-17` (photos and videos on places, Melis).

## 6. Gaps

### Features in "What Ci sto already has" with no stories

- **Sign up and log in** (university email for Students, own account for Partners): no story for any user.
- **Partner sign up:** no story. `PAR-01` covers only the business profile.
- **Organizer: create, preview and publish a plan:** no story for the basic flow. `ORG-01` and `ORG-02` add to it.
- **Student profile with interests:** no story for setting it up. `STU-01` (New idea) and `STU-04` use it.
- **Report a problem and community rules:** no story of its own. Only used inside `ORG-23` (criterion 2) and `PAR-14` (criterion 3).

### Flows with few stories

- **Student:** sign up (0), costs (1), photos (1), during the trip (1, plus the poll `STU-20`).
- **Organizer:** managing join requests (only `ORG-21`, criterion 2), costs (1), Partners (1).
- **Partner:** sign up (0), business profile (1), talking with an Organizer (0).
- **During the trip** is thin for all three users. Most stories are about the "Before" moment.

### Stories without a frame

25 final stories have no frame yet: `STU-01`, `STU-02`, `STU-03`, `STU-09`, `STU-11`, `STU-12`, `STU-14`, `STU-16`, `STU-17`, `ORG-01`, `ORG-04`, `ORG-05`, `ORG-06`, `ORG-07`, `ORG-09`, `ORG-12`, `ORG-17`, `PAR-02`, `PAR-05`, `PAR-08`, `PAR-10`, `PAR-11`, `PAR-13`, `PAR-16`, `PAR-19`. They come from Melis, Amber and Camila, who delivered no frames. Six agreed `Must` stories have no frame: `STU-02`, `STU-09`, `ORG-01`, `ORG-05`, `ORG-12` and `PAR-02`.

Elena's frames for `STU-21`, `STU-23` and `ORG-22` link to the Figma file, not to the frame.

### Stories without acceptance criteria or without a friction

None. Every story has criteria and at least one friction. One link to check: `PAR-CAM-02` (in `PAR-17`) links `F-PAR-CAM-02`, a worry that a loud group scares other customers. The link looks weak. Camila can check it.

### Frictions that no story answers

- **Student:** `F-STU-01` (affordable stay, Melis), `F-STU-04` (local tips lost in WhatsApp, Pieter), `F-STU-13` (type of stay, Pieter), `F-STU-20` (a badly planned group trip, Melis).
- **Organizer:** `F-ORG-06` (Google reviews not reliable, Melis), `F-ORG-07` (flights decide the dates, Camila), `F-ORG-13` (different energy levels, Amber), `F-ORG-16` (expensive stays, Pieter), `F-ORG-23` (weather changes the plan, Pieter).
- **Partner:** none.

`F-ORG-06` is close to `ORG-15` (tips from the Cerchia), but no story links it.

### Acceptance criteria that no frame shows

Not checked image by image. From the authors' notes and the missing frames:

- `ORG-18` criteria 1 and 3 (who is in the chat): not drawn (Elena).
- `STU-24` criterion 3 (the message does not show): not drawn, because it is the absence of a screen (Riccardo).
- `STU-07`: Giuli's frame shows her criteria 1 and 3. Pieter's frame is an alternative.
- Criteria that come only from Melis, Amber or Camila have no frame, also inside merged stories: `STU-15` criterion 4, `ORG-15` criterion 5, `PAR-17` criterion 3.
- Every criterion of the 25 stories without a frame.

### Dependencies that nobody owns

- A decision on **payments**: who holds the money for deposits, costs and Partner bookings (Melis, Amber, Riccardo, Pieter, Camila, Elena). If Ci sto handles money, a payment partner (Pieter).
- A decision on **privacy**: what Students and Partners see about other people (Pieter, Giuli, Melis, Camila).
- A decision on **ratings**: who can rate whom (Camila, Amber, Pieter, Giuli).
- **Real Partners** to test the Partner stories. None is confirmed (Melis, Giuli, Riccardo, Pieter). Panto and Eterna are possible, not confirmed (Riccardo).
- **Public local sources** for each city (Camila, `STU-16`).
- The **"this or that" questions** for `STU-01` (Camila).

## 7. New ideas

Every final story with the status `New idea`, grouped by idea. They stay `New idea`. The team decides.

| New idea | Final stories | Proposed by | People |
|---|---|---|---|
| Group votes, polls and group questions | `ORG-06`, `ORG-08`, `ORG-10`, `ORG-11`, `STU-20` | Amber, Elena, Pieter, Riccardo | 4 |
| Deposits and proof of payment | `ORG-12`, `ORG-13`, `PAR-08`, `PAR-09` | Amber, Pieter, Melis, Riccardo | 4 |
| Trust scores, ratings and reviews between Partners and groups | `PAR-10`, `PAR-11`, `PAR-12`, `PAR-18`, `ORG-23` | Amber, Camila, Pieter, Giuli | 4 |
| House rules per Partner | `PAR-13`, `PAR-14`, `PAR-15` | Amber, Giuli, Pieter | 3 |
| Split the costs of a trip | `ORG-22`, `STU-22` | Elena, Pieter | 2 |
| Budget tools: spend and save labels, ask the group's budget | `ORG-01`, `ORG-03` | Amber, Riccardo | 2 |
| Photos and videos: trip album, photos on places | `STU-23`, `ORG-17` | Elena, Melis | 2 |
| Participant list with shared interests (status conflict) | `STU-07` | Pieter (Giuli says Defined) | 1 |
| Ask my Cerchia for tips (status conflict) | `ORG-15` | Melis (Pieter says Defined) | 1 |
| Recommendations for Partners (status conflict) | `PAR-17` | Camila (Riccardo says Defined) | 1 |
| "This or that" travel-style questions and matching | `STU-01` | Camila | 1 |
| Save travel inspiration to a library; creator collections with affiliate links | `STU-03` | Amber | 1 |
| Plans in a language I want to practise | `STU-05` | Elena | 1 |
| Local experiences run by Partners, GetYourGuide-style | `STU-06` | Riccardo | 1 |
| A trip page whose vibe changes with the people who join | `STU-11` | Amber | 1 |
| Time-bound "Ci sto now" rewards | `STU-12` | Amber | 1 |
| A warm message and similar plans when a request does not go through | `STU-13` | Giuli | 1 |
| A personal saving plan for a trip | `STU-14` | Amber | 1 |
| Local tips from public local sources | `STU-16` | Camila | 1 |
| "Changed" notice and "Still in?" after a change | `STU-18`, `ORG-19` | Giuli | 1 |
| Welcome, pinned ice-breaker and a meetup before the trip | `STU-19`, `ORG-20` | Giuli | 1 |
| Routes inside a trip based on interests | `STU-21` | Elena | 1 |
| Plan something again with the people you met | `STU-25` | Giuli | 1 |
| What to book and when; closed and free days | `ORG-04` | Camila | 1 |
| Everyone's OK on the plan ("OK" / "Suggest a change") | `ORG-05` | Camila | 1 |
| Food needs, allergies and arrival dates | `ORG-07` | Camila | 1 |
| Group interests summary for the Organizer | `ORG-09` | Melis | 1 |
| Shared list of saved places on a map | `ORG-16` | Elena | 1 |
| "Cerchia only" plans and a kind decline message | `ORG-21` | Giuli | 1 |
| Home kits for plans at home | `PAR-04` | Giuli | 1 |
| Cancel deadline for group bookings | `PAR-05` | Camila | 1 |
| Group bookings with the date and number of people | `PAR-06` | Elena | 1 |
| Capacity calendar and waiting list for Partners | `PAR-07` | Giuli | 1 |
| "Come back" offers to past students | `PAR-16` | Melis | 1 |
| Ci sto Partner Convent | `PAR-19` | Amber | 1 |

Ideas in notes or in section 1 of a deliverable, with no story of their own:

- A brand proposal: new palette, logo with one stroke weight, stickers and the "Ci sto" animation (Elena). Not approved. Max and the team decide.
- Early bird price and an upfront full price (Amber, notes of `ORG-01`).
- A "surprise mix": the Organizer keeps one activity secret (Amber, notes of `ORG-06`).
- Locals' recommendations as extra votes (Amber, notes of `ORG-06`).
- A pre-trip meetup at a Partner's place (Giuli, notes of `ORG-20`).
- Plans in a rented space, for students who can't host at home (Giuli, open questions).

## 8. Open questions

Merged and grouped by topic. Repeats are removed. The authors and who should answer are kept.

### Money and payments

- Who handles the money (trip prices, deposits, shared costs, Partner bookings): Ci sto, the Organizer or the Partner? Does money move inside Ci sto, or do people only keep track here? (Elena, Melis, Amber, Riccardo, Pieter, Camila; team, Max, payment partner)
- What happens to a deposit when someone drops out? (Pieter; team)
- Should a group pay a deposit or a minimum spend to a Partner before the night? (Camila; team, partners)
- Is the trip price the full price, or only part of it? Does it include the flight? (Melis, Riccardo; Max, team)
- Who pays for "Ci sto now" rewards, and does a Student keep the reward if the request is declined? (Amber; team)
- How do creators earn from their links, and who pays them? (Amber; team)
- Who checks that a group price is really lower than the normal price? (Riccardo; team)

### Privacy, trust and ratings

- Can every Student see all participants of a plan, or only people from their Cerchia? Can a person hide that they joined? (Pieter, Giuli; team)
- Which participant information may a Partner see? (Pieter; team)
- Do Students agree that the Organizer sees their interests? (Melis; team, checked on a trip)
- Allergies are health data. Does each person choose who can see them? (Camila; team)
- Photos of people: how do we get their agreement before we share them? (Elena, Melis; team)
- What do we think of trust scores and strikes? Do other Students see a Student's points? (Amber; team)
- Does a rating belong to the group, the Organizer or each participant? Can students see and answer a rating? Who checks that a rating is fair? (Pieter, Amber, Camila; team)
- Who is responsible if one participant breaks the house rules: the participant, the Organizer or the group? (Pieter; team)
- Can a Partner answer a recommendation? (Riccardo; team)
- Can a Student hide or lower some friends' recommendations, without the friend knowing? (Camila; team)

### Recommendations and local tips

- Who counts as a "local"? (Elena, Riccardo; team)
- How does the app know who has been to a city? (Melis; team)
- Who collects and checks local tips from public sources: the team, an AI or Partners? (Camila; team)
- Where do the stops of a route, and the booking and closing information, come from: locals, the Organizer, Partners? (Elena, Camila; team)
- Can people add short videos to tips? Can trip videos made for Instagram be reused? (Melis; team)
- Can we import an existing Google Maps list? (Elena; Max)
- Is a travel library public or private by default? (Amber; team)

### Plans, groups and the Cerchia

- Who can propose activities and change a plan: only the Organizer, or the group by vote? How often can a live plan change, and when must people confirm again? Does a change reach the Partner? (Elena, Giuli; team)
- Who closes a vote or a poll: the Organizer, anyone, or a date? Are the poll and the group question one feature? (Riccardo, Pieter; team)
- Is there a deadline to answer an invitation or the group OK? What happens if one person never answers? (Riccardo, Camila; team)
- Can two people organise together, with different roles? (Amber; team)
- Who sets the language of a plan? (Elena; team)
- Is the Cerchia one-way, or must the other person accept? (Riccardo; team)
- If Organizers can make "Cerchia only" plans, how does Ci sto keep its promise of opening groups? (Giuli; team)
- What does the app say when a request does not go through, without breaking the "I'm in" promise? What about a Student who is turned away many times? (Giuli; team)
- When a Student starts the next plan, they become an Organizer. Is that OK? (Giuli; team)
- When people from a plan become friends, how does Ci sto keep them using the app? Does a Student who arrives knowing nobody face the same frictions, only stronger? (Giuli; team)
- Does the plan chat replace WhatsApp, or live next to it? (Giuli; team)
- Can people who joined add stickers and photos to the trip page, or only the Organizer? (Amber; team)
- Which "this or that" questions do we ask, and who writes them? (Camila; team)
- Trip album: how much space, for how long, and who can delete a photo? (Elena; team)
- Is Ci sto for Polimi students only, or for all universities in Milan? (Riccardo; team)
- Can anybody post a plan, or should an Organizer be a verified person whose plans the team checks? How is that different from a Partner? Who is the person in charge during a trip? (Riccardo; Max, team)
- Plan categories from interests: do they match the feed filters? (Giuli; team)
- Could a plan happen in a rented space? Home kits: delivery and the privacy of home addresses. (Giuli; team)

### Partners

- What discount and minimum group size work for restaurants and hostels? Can Partners set a minimum group size? (Elena, Melis; partner)
- Until when can a group change its booking? (Elena; partner)
- How many offers can a Partner send before it feels like spam? (Melis; partner)
- Does Ci sto check a Partner before their first experience goes live? (Riccardo; team)
- Who sits on the Partner Convent board, and what does a Partner get from it? (Amber; team)
- Will a Partner in Amsterdam work with us? (Melis; Max)
- Most Partner frictions are Assumption: check them in the venue interviews in week 3. (Giuli, Camila, Elena; Partners workstream)

### Design and mockups

- Which tabs does the app have? See C-12. (Elena, Giuli, Pieter, Riccardo; Max)
- Do we need an error colour? See C-13. (Elena, Riccardo; Max)
- Can the new components join the design system: toggle, round checkbox, one-tap star rating, capacity bar (Giuli); poll card with result bars, progress meter, number stepper, star rating (Pieter); vote bar and stat card (Riccardo)? (Max)
- Partner actions like "Accept group" use the blue secondary button, because ci-sto-red is only for "Ci sto". Is that right? (Pieter; Max)
- Brand proposal: which palette (A or B), and do we want it at all? Can we use the font "Obo Star" (licence not checked)? (Elena; Max, team)
- `STU-11` gives each trip its own colours and stickers. Does that fit the rule that mockups use only the design system? (Synthesis; Max)
- Is one proto-persona per friction OK for the synthesis? (Giuli; Max)

### For Max, from the synthesis

- Who else is on the team, and who has not delivered yet?
- Was the app used on the Amsterdam trip (5–8 December)?

## 9. Dependencies

- **Payments:** a team decision on prices, deposits and payments, and a payment partner if Ci sto handles money. Needed by `STU-10`, `ORG-12`, `ORG-13`, `PAR-08`, `PAR-09`, `STU-22`, `ORG-22`. (Melis, Riccardo, Pieter, Amber, Camila, Elena) **No owner.**
- **Privacy:** a team decision on what Students and Partners see about other people. (Pieter) **No owner.**
- **Ratings:** a team decision on who can rate whom. (Camila) **No owner.**
- **Partners:** real Partners, in Amsterdam or for the next trips, to test the Partner stories. None is confirmed. Panto and Eterna are possible, not confirmed. (Melis, Giuli, Riccardo, Pieter) Owner: Partners workstream (Giuli).
- **Partner interviews** (week 3) to check the Partner frictions and offer details. (Elena, Camila, Giuli) Owner: Partners workstream (Giuli).
- **Student survey** (week 8) to check `F-STU-08` (from `F-STU-ELE-03`). (Elena)
- **Prototype stories:** a team decision on which stories go into the prototype (week 2). (Elena)
- **Backend** for change notices (`STU-18`, `ORG-19`) and Partner calendars (`PAR-07`). (Giuli) Owner: Max, prototype.
- **Cerchia and invitations** working in the prototype, for `ORG-14`. (Riccardo)
- **"Who you met" screen**, which `STU-25` builds on. (Giuli) Owner: Max.
- **People who know Amsterdam** (or the next city), to test tips from the Cerchia: `STU-15`, `ORG-15`. (Melis, Pieter)
- **Photos and short videos** from the team's trips, with the agreement of the people in them, for `ORG-17`. (Melis)
- **Public local sources** for each city, for `STU-16`. (Camila) **No owner.**
- **Brand proposal:** a decision from Max before any mockup uses it. (Elena) Owner: Max.
- **Figma crash course** before Amber can draw her frames. (Amber)

## 10. First trip with the app: Must stories

Today is 10 December 2026. The Amsterdam trip (5–8 December) has passed. **We do not know if the team used the app in Amsterdam.** The 12-week plan says that if the app was not ready for Amsterdam, the ski trip becomes the first trip with the app. So this list targets the **ski trip, 8–10 January 2027** (`docs/12-week-plan.md`).

These are the final stories with an agreed `Must` priority: every source gave `Must` and no other version of the story gave another priority. 14 stories: 5 Student, 8 Organizer, 1 Partner.

| Final ID | Title | Sources | Status | Notes |
|---|---|---|---|---|
| STU-02 | Find a group going to a place I want to visit | STU-MEL-02 (Melis) | Defined | No frame yet. |
| STU-07 | See who is going on a plan before I say "Ci sto" | STU-GIU-01 (Giuli), STU-PIE-01 (Pieter) | Status conflict (C-06) | Merged from two sources. |
| STU-08 | Check the program before I join a trip | STU-ELE-02 (Elena) | Defined |  |
| STU-09 | Join a trip that is already planned | STU-MEL-01 (Melis) | Defined | No frame yet. Overlaps with `STU-07` and `STU-10`. |
| STU-10 | See the full price before I join | STU-RIC-02 (Riccardo) | Defined | Depends on the payments decision. |
| ORG-01 | Label my trip by what it spends and saves on | ORG-AMB-01 (Amber) | New idea | No frame yet. |
| ORG-02 | Keep the program up to date in the app | ORG-ELE-02 (Elena) | Defined | Conflict C-03 with `ORG-19` on how a change is shown. |
| ORG-05 | Get everyone's OK on the plan | ORG-CAM-01 (Camila) | New idea | No frame yet. |
| ORG-12 | Know who is really coming | ORG-AMB-03 (Amber) | New idea | No frame yet. Conflict C-02 with `ORG-13`. Depends on payments. |
| ORG-13 | Collect money before booking | ORG-PIE-01 (Pieter) | New idea | Conflict C-02 with `ORG-12`. Depends on payments. |
| ORG-14 | Propose a trip to my group and see who is in | ORG-RIC-01 (Riccardo) | Defined | Needs the Cerchia and invitations in the prototype. |
| ORG-18 | Talk to the group in the plan chat | ORG-ELE-04 (Elena) | Defined |  |
| ORG-19 | Share a change once and know who is still in | ORG-GIU-01 (Giuli) | New idea | Conflict C-03 with `ORG-02`. Needs a backend for notices. |
| PAR-02 | Make an offer for a student group and see who joins | PAR-MEL-02 (Melis) | Defined | No frame yet. Status question on the minimum group size (C-06). |

Not in this list, because versions of the same story disagree on the priority (see C-07, C-08, C-10): `PAR-08` (Must for Melis), `PAR-10` (Must for Amber), `PAR-12` (Must for Pieter) and `PAR-14` (Must for Giuli). The team must decide their priority first.

Things to note before the team chooses:

- 6 of the 14 stories are `New idea` or have a status conflict: `STU-07`, `ORG-01`, `ORG-05`, `ORG-12`, `ORG-13`, `ORG-19`. The `Must` rule says the trip cannot happen without them. The team may want to check that for each one.
- `ORG-12` and `ORG-13` are both `Must` but disagree (C-02). `ORG-02` and `ORG-19` are both `Must` but disagree on how a change is shown (C-03).
- 6 of the 14 stories have no frame yet.
- Several depend on the payments decision, which has no owner yet.

## 11. ID map

Every source story and every source friction, with its final ID. `kept`: the story or friction is in the synthesis as it was. `merged`: it was merged with others. `conflict`: it stays a separate final story because it disagrees with another version (see section 5).

### Stories

| Source ID | Author | Final ID | What happened |
|---|---|---|---|
| STU-ELE-01 | Elena | STU-15 | merged (see C-05) |
| STU-ELE-02 | Elena | STU-08 | kept |
| STU-ELE-03 | Elena | STU-04 | kept |
| STU-ELE-04 | Elena | STU-05 | kept |
| STU-ELE-05 | Elena | STU-23 | kept |
| STU-ELE-06 | Elena | STU-21 | kept |
| ORG-ELE-01 | Elena | ORG-08 | conflict (C-01) |
| ORG-ELE-02 | Elena | ORG-02 | conflict (C-03) |
| ORG-ELE-03 | Elena | ORG-16 | kept |
| ORG-ELE-04 | Elena | ORG-18 | kept |
| ORG-ELE-05 | Elena | ORG-22 | conflict (C-04) |
| PAR-ELE-01 | Elena | PAR-03 | merged |
| PAR-ELE-02 | Elena | PAR-06 | kept (related to C-10) |
| PAR-ELE-03 | Elena | PAR-01 | kept |
| STU-MEL-01 | Melis | STU-09 | kept |
| STU-MEL-02 | Melis | STU-02 | kept |
| STU-MEL-03 | Melis | STU-15 | merged (see C-05) |
| ORG-MEL-01 | Melis | ORG-15 | merged (see C-06) |
| ORG-MEL-02 | Melis | ORG-09 | kept |
| ORG-MEL-03 | Melis | ORG-17 | kept |
| PAR-MEL-01 | Melis | PAR-08 | conflict (C-10) |
| PAR-MEL-02 | Melis | PAR-02 | kept (related to C-06) |
| PAR-MEL-03 | Melis | PAR-16 | kept |
| STU-AMB-01 | Amber | STU-03 | kept |
| STU-AMB-02 | Amber | STU-11 | kept |
| STU-AMB-03 | Amber | STU-12 | kept |
| STU-AMB-04 | Amber | STU-14 | kept |
| ORG-AMB-01 | Amber | ORG-01 | kept |
| ORG-AMB-02 | Amber | ORG-06 | conflict (C-01) |
| ORG-AMB-03 | Amber | ORG-12 | conflict (C-02) |
| PAR-AMB-01 | Amber | PAR-10 | conflict (C-07) |
| PAR-AMB-02 | Amber | PAR-19 | kept |
| PAR-AMB-03 | Amber | PAR-13 | conflict (C-08, C-09) |
| STU-GIU-01 | Giuli | STU-07 | merged (see C-06) |
| STU-GIU-02 | Giuli | STU-18 | conflict (C-03) |
| STU-GIU-03 | Giuli | STU-19 | kept |
| STU-GIU-04 | Giuli | STU-25 | kept |
| STU-GIU-05 | Giuli | STU-13 | kept |
| ORG-GIU-01 | Giuli | ORG-19 | conflict (C-03) |
| ORG-GIU-02 | Giuli | ORG-20 | kept |
| ORG-GIU-03 | Giuli | ORG-21 | kept |
| ORG-GIU-04 | Giuli | ORG-23 | kept (related to C-09) |
| PAR-GIU-01 | Giuli | PAR-14 | conflict (C-08) |
| PAR-GIU-02 | Giuli | PAR-07 | kept |
| PAR-GIU-03 | Giuli | PAR-04 | kept |
| STU-RIC-01 | Riccardo | STU-15 | merged (see C-05) |
| STU-RIC-02 | Riccardo | STU-10 | kept |
| STU-RIC-03 | Riccardo | STU-06 | kept |
| STU-RIC-04 | Riccardo | STU-24 | kept |
| ORG-RIC-01 | Riccardo | ORG-14 | kept |
| ORG-RIC-02 | Riccardo | ORG-03 | kept |
| ORG-RIC-03 | Riccardo | ORG-11 | conflict (C-01) |
| PAR-RIC-01 | Riccardo | PAR-17 | merged (see C-06, C-11) |
| PAR-RIC-02 | Riccardo | PAR-03 | merged |
| PAR-RIC-03 | Riccardo | PAR-09 | conflict (C-10) |
| STU-PIE-01 | Pieter | STU-07 | merged (see C-06) |
| STU-PIE-02 | Pieter | STU-20 | kept (related to C-01) |
| STU-PIE-03 | Pieter | STU-22 | conflict (C-04) |
| ORG-PIE-01 | Pieter | ORG-13 | conflict (C-02) |
| ORG-PIE-02 | Pieter | ORG-10 | kept (related to C-01) |
| ORG-PIE-03 | Pieter | ORG-15 | merged (see C-06) |
| PAR-PIE-01 | Pieter | PAR-12 | conflict (C-07) |
| PAR-PIE-02 | Pieter | PAR-15 | conflict (C-08) |
| PAR-PIE-03 | Pieter | PAR-18 | conflict (C-09) |
| STU-CAM-01 | Camila | STU-01 | kept |
| STU-CAM-02 | Camila | STU-16 | kept |
| STU-CAM-03 | Camila | STU-17 | kept |
| ORG-CAM-01 | Camila | ORG-05 | kept |
| ORG-CAM-02 | Camila | ORG-07 | kept |
| ORG-CAM-03 | Camila | ORG-04 | kept |
| PAR-CAM-01 | Camila | PAR-11 | conflict (C-07) |
| PAR-CAM-02 | Camila | PAR-17 | merged (see C-06, C-11) |
| PAR-CAM-03 | Camila | PAR-05 | kept (related to C-09) |

### Frictions

| Source ID | Author | Final ID | What happened |
|---|---|---|---|
| F-STU-ELE-01 | Elena | F-STU-22 | merged |
| F-STU-ELE-02 | Elena | F-STU-19 | kept |
| F-STU-ELE-03 | Elena | F-STU-08 | kept |
| F-STU-ELE-04 | Elena | F-STU-15 | kept |
| F-STU-ELE-05 | Elena | F-STU-25 | kept |
| F-ORG-ELE-01 | Elena | F-ORG-02 | merged |
| F-ORG-ELE-02 | Elena | F-ORG-17 | kept |
| F-ORG-ELE-03 | Elena | F-ORG-20 | kept |
| F-ORG-ELE-04 | Elena | F-ORG-26 | kept |
| F-PAR-ELE-01 | Elena | F-PAR-02 | kept |
| F-PAR-ELE-02 | Elena | F-PAR-04 | merged |
| F-PAR-ELE-03 | Elena | F-PAR-01 | merged |
| F-PAR-ELE-04 | Elena | F-PAR-03 | kept |
| F-STU-MEL-01 | Melis | F-STU-05 | kept |
| F-STU-MEL-02 | Melis | F-STU-09 | merged |
| F-STU-MEL-03 | Melis | F-STU-07 | merged |
| F-STU-MEL-04 | Melis | F-STU-01 | kept |
| F-STU-MEL-05 | Melis | F-STU-20 | kept |
| F-ORG-MEL-01 | Melis | F-ORG-06 | kept |
| F-ORG-MEL-02 | Melis | F-ORG-18 | kept |
| F-ORG-MEL-03 | Melis | F-ORG-12 | kept |
| F-ORG-MEL-04 | Melis | F-ORG-10 | kept |
| F-PAR-MEL-01 | Melis | F-PAR-10 | kept |
| F-PAR-MEL-02 | Melis | F-PAR-09 | merged |
| F-PAR-MEL-03 | Melis | F-PAR-14 | merged |
| F-STU-AMB-01 | Amber | F-STU-12 | kept |
| F-STU-AMB-02 | Amber | F-STU-09 | merged |
| F-STU-AMB-03 | Amber | F-STU-07 | merged |
| F-STU-AMB-04 | Amber | F-STU-02 | kept |
| F-STU-AMB-05 | Amber | F-STU-16 | kept |
| F-ORG-AMB-01 | Amber | F-ORG-01 | merged |
| F-ORG-AMB-02 | Amber | F-ORG-13 | kept |
| F-ORG-AMB-03 | Amber | F-ORG-03 | kept |
| F-ORG-AMB-04 | Amber | F-ORG-14 | kept |
| F-PAR-AMB-01 | Amber | F-PAR-09 | merged |
| F-PAR-AMB-02 | Amber | F-PAR-01 | merged |
| F-PAR-AMB-03 | Amber | F-PAR-08 | merged |
| F-PAR-AMB-04 | Amber | F-PAR-12 | kept |
| F-PAR-AMB-05 | Amber | F-PAR-14 | merged |
| F-STU-GIU-01 | Giuli | F-STU-09 | merged |
| F-STU-GIU-02 | Giuli | F-STU-03 | kept |
| F-STU-GIU-03 | Giuli | F-STU-10 | kept |
| F-STU-GIU-04 | Giuli | F-STU-26 | merged |
| F-STU-GIU-05 | Giuli | F-STU-11 | kept |
| F-ORG-GIU-01 | Giuli | F-ORG-21 | kept |
| F-ORG-GIU-02 | Giuli | F-ORG-19 | kept |
| F-ORG-GIU-03 | Giuli | F-ORG-15 | kept |
| F-ORG-GIU-04 | Giuli | F-ORG-22 | kept |
| F-PAR-GIU-01 | Giuli | F-PAR-08 | merged |
| F-PAR-GIU-02 | Giuli | F-PAR-06 | kept |
| F-PAR-GIU-03 | Giuli | F-PAR-07 | kept |
| F-STU-RIC-01 | Riccardo | F-STU-22 | merged |
| F-STU-RIC-02 | Riccardo | F-STU-06 | kept |
| F-STU-RIC-03 | Riccardo | F-STU-23 | kept |
| F-STU-RIC-04 | Riccardo | F-STU-26 | merged |
| F-ORG-RIC-01 | Riccardo | F-ORG-04 | kept |
| F-ORG-RIC-02 | Riccardo | F-ORG-01 | merged |
| F-ORG-RIC-03 | Riccardo | F-ORG-25 | merged |
| F-ORG-RIC-04 | Riccardo | F-ORG-11 | merged |
| F-PAR-RIC-01 | Riccardo | F-PAR-04 | merged |
| F-PAR-RIC-02 | Riccardo | F-PAR-05 | kept |
| F-PAR-RIC-03 | Riccardo | F-PAR-09 | merged |
| F-STU-PIE-01 | Pieter | F-STU-09 | merged |
| F-STU-PIE-02 | Pieter | F-STU-13 | kept |
| F-STU-PIE-03 | Pieter | F-STU-21 | kept |
| F-STU-PIE-04 | Pieter | F-STU-24 | kept |
| F-STU-PIE-05 | Pieter | F-STU-04 | kept |
| F-ORG-PIE-01 | Pieter | F-ORG-02 | merged |
| F-ORG-PIE-02 | Pieter | F-ORG-05 | kept |
| F-ORG-PIE-03 | Pieter | F-ORG-23 | kept |
| F-ORG-PIE-04 | Pieter | F-ORG-11 | merged |
| F-ORG-PIE-05 | Pieter | F-ORG-16 | kept |
| F-PAR-PIE-01 | Pieter | F-PAR-08 | merged |
| F-PAR-PIE-02 | Pieter | F-PAR-11 | kept |
| F-PAR-PIE-03 | Pieter | F-PAR-09 | merged |
| F-STU-CAM-01 | Camila | F-STU-17 | kept |
| F-STU-CAM-02 | Camila | F-STU-22 | merged |
| F-STU-CAM-03 | Camila | F-STU-14 | kept |
| F-STU-CAM-04 | Camila | F-STU-18 | kept |
| F-ORG-CAM-01 | Camila | F-ORG-07 | kept |
| F-ORG-CAM-02 | Camila | F-ORG-24 | kept |
| F-ORG-CAM-03 | Camila | F-ORG-08 | kept |
| F-ORG-CAM-04 | Camila | F-ORG-25 | merged |
| F-ORG-CAM-05 | Camila | F-ORG-09 | kept |
| F-PAR-CAM-01 | Camila | F-PAR-08 | merged |
| F-PAR-CAM-02 | Camila | F-PAR-13 | kept |
| F-PAR-CAM-03 | Camila | F-PAR-15 | kept |
| F-PAR-CAM-04 | Camila | F-PAR-09 | merged |
