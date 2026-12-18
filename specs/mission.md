# Mission — Silk Road Kitchen Mobile App

## Goal
Build a simple, cross-platform mobile prototype for Silk Road Kitchen (Tashkent) so
guests can browse the menu, reserve a table, and pre-order dishes before arrival.

## Users and Stakeholder Needs
- **Dilshod (owner):** Advance bookings with pre-orders reduce no-shows and let the kitchen start plov on time.
- **Malika (head chef):** Each booking shows itemized dishes and quantities plus a computed kitchen start time (`arrival - longest prepTime`). The 2-hour lead rule is communicated clearly.
- **Aziza (manager):** Accessible layout with large touch targets (`>= 56 px` tall), `18 pt` body/button text, minimal steps, and clear UZS pricing on Android and iPhone.
- **Guests:** Browse dishes with prep time and price, pick date/time/guests, receive a confirmation number and table assignment, and reschedule or cancel bookings.

## Reference Design
- Wireframes and User Flow: `docs/wireframes/`
- UML Class and Sequence diagrams: `docs/uml/`
- Implemented example scenario: Fri, Dec 18, 18:00, 4 guests, Table 6, 1 Plov + 2 Salad = 112 000 UZS, kitchen starts at 17:00.
