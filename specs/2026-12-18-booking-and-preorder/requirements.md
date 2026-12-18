# Requirements — Booking, Pre-order, Confirmation, and My Bookings
- Guest chooses date, time (`16:00`–`21:00`), guests (`1–6`), name, and phone, then checks availability.
- If the slot is free, assign a table (`Table 6` for 4 guests) and continue to `Pre-order`. If taken, suggest free alternative times.
- `Pre-order` shows editable slot (`Edit`), itemized dish quantities and subtotals, total in UZS, computed kitchen start time (`arrival - max prepTime`), and Chef Malika's 2-hour reminder.
- Confirming clears the cart, stores the booking, and opens `Booking confirmed` with confirmation `#id`, table, status, dishes, total, and kitchen start time.
- `My bookings` lists bookings and allows `Change time` (with conflict check and recomputed kitchen start time) or `Cancel`.
