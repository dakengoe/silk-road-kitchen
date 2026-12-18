# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Student Info
- Name: Dauletbay Baqbergenov
- Student ID: u2610028
- Course: Introduction to IT — Homework 13

## Scenario Alignment Note
The lab prompt's example uses **19:00**, while the wireframes, user flow, and app
screenshots in this repo use **Fri, Dec 18 at 18:00** for 4 guests at Table 6:
1 Plov (52 000 UZS, 60 min prep) + 2 Salads (30 000 UZS each, 10 min prep)
= **112 000 UZS**, with **Kitchen starts: 17:00**.

## Project Layout
- `app/` — Expo Router screens (`Home`, `Menu`, `Dish details`, `Book a table`, `Pre-order`, `Booking confirmed`, `My bookings`)
- `src/` — TypeScript types, menu/table data, and `AppContext` state
- `docs/wireframes/` — Hand-drawn wireframes and User Flow
- `docs/uml/` — Hand-drawn UML Class and Sequence diagrams
- `docs/screenshots/` — 7 Expo Go screenshots of the running app
- `specs/` — Mission, tech stack, roadmap, and feature specs

## Current Limitations
- Menu cards use styled placeholder boxes instead of real food photos.
- Bookings are stored in memory (`AppContext`) and reset when the app reloads.
- Chef Malika's 2-hour advance rule is shown as a reminder on Pre-order rather than enforced against the device clock.
- Availability checks whether any confirmed booking already holds that date and time slot.

## Run & Check
```bash
npx tsc --noEmit
npx expo start
