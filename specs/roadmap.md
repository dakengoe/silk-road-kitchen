# Roadmap

## Phase 1 — Home Screen and Navigation (`specs/2026-12-18-home-and-navigation/`)
- [x] Replace starter template Home screen with Silk Road Kitchen branding and opening hours (11:00–23:00)
- [x] Bottom tab bar with `Home`, `Menu`, and `Bookings`
- [x] Large `Book a table` and `View menu` buttons (`>= 56 px`, `18 pt` text)

## Phase 2 — Menu and Dish Details (`specs/2026-12-18-menu-and-dish-details/`)
- [x] Define TypeScript models matching the UML Class Diagram (`src/models/types.ts`)
- [x] Add menu items (`Plov`, `Salad`), tables (`2, 4, 6, 8`), `formatUZS`, and `computeKitchenStartTime` (`src/data/menu.ts`)
- [x] Categorized `Menu` screen (`Main`, `Salads`) with `+ Add` button and floating `View (N)` button
- [x] `Dish details` screen (`app/dish/[id].tsx`) showing price, prep time, description, and quantity stepper

## Phase 3 — Booking, Pre-order, Confirmation, and My Bookings (`specs/2026-12-18-booking-and-preorder/`)
- [x] `Book a table` screen with tappable date (`Fri, Dec 18`–`Sun, Dec 20`) and time (`16:00`–`21:00`) chips, guest stepper (1–6), name, phone, availability check, and alternative time suggestions
- [x] `Pre-order` screen with editable booking slot (`Edit` button), itemized quantities, total in UZS, computed kitchen start time, Chef Malika's 2-hour note, and double-booking check
- [x] `Booking confirmed` screen displaying confirmation ID, table, status, dishes, total, and kitchen start time
- [x] `My bookings` screen with inline `Change time` (recomputing kitchen start time) and `Cancel`

## Future Improvements (Not Yet Built)
- [ ] Replace placeholder boxes with real dish photos
- [ ] Persist bookings locally (e.g., AsyncStorage)
- [ ] Enforce per-table availability and the 2-hour advance rule against current clock time
