import { MenuItem, Table } from '../models/types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plov',
    name: 'Plov',
    category: 'Main',
    price: 52000,
    prepTime: 60,
    description: 'Traditional Tashkent festive rice pilaf with tender beef, yellow carrots, chickpeas, and fragrant cumin.',
    isAvailable: true,
  },
  {
    id: 'salad',
    name: 'Salad',
    category: 'Salads',
    price: 30000,
    prepTime: 10,
    description: 'Fresh Achichuk salad with ripe tomatoes, thinly sliced onions, and basil.',
    isAvailable: true,
  },
];

export const TABLES: Table[] = [
  { number: 2, seats: 2 },
  { number: 4, seats: 4 },
  { number: 6, seats: 4 },
  { number: 8, seats: 6 },
];

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} UZS`;
}

// Subtract max prepTime from booking time (e.g. "18:00" - 60m = "17:00")
export function computeKitchenStartTime(timeStr: string, items: { menuItem: MenuItem; quantity: number }[]): string {
  if (items.length === 0) return timeStr;
  const maxPrep = Math.max(...items.map((i) => i.menuItem.prepTime));
  const [h, m] = timeStr.split(':').map(Number);
  const totalMinutes = h * 60 + m - maxPrep;
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const mm = String(totalMinutes % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}
