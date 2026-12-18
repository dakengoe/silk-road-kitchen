# Tech Stack

- **Framework:** Expo with React Native and TypeScript (cross-platform Android/iOS).
- **Navigation:** `expo-router` (bottom tabs for Home, Menu, Bookings; stack screens for Dish details, Book a table, Pre-order, Booking confirmed).
- **UI & Styling:** React Native core components (`View`, `Text`, `Pressable`, `ScrollView`, `TextInput`, `StyleSheet`, `SafeAreaView`, `KeyboardAvoidingView`) — zero extra UI libraries.
- **State Management:** React Context (`src/context/AppContext.tsx`) with in-memory bookings and pre-order cart.
- **Models & Data:** `src/models/types.ts` and `src/data/menu.ts` (`MENU_ITEMS`, `TABLES`, `formatUZS`, `computeKitchenStartTime`).
- **Accessibility Targets:** Minimum button/chip height `56 px`, main text/button labels `18 pt`.
- **Testing & Checks:** `npx tsc --noEmit` and manual verification in Expo Go.
- **Out of Scope for Prototype:** Backend database, AsyncStorage persistence, online payments, real photography assets, and live clock enforcement for the 2-hour rule.
