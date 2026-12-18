import React, { createContext, useContext, useState } from 'react';
import { Booking, MenuItem, OrderItem } from '../models/types';
import { computeKitchenStartTime, TABLES } from '../data/menu';

export const DATE_OPTIONS = ['Fri, Dec 18', 'Sat, Dec 19', 'Sun, Dec 20'];
export const TIME_SLOTS = ['16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

interface DraftBooking {
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  tableNumber: number | null;
}

interface AvailabilityResult {
  free: boolean;
  tableNumber?: number;
  alternatives?: string[];
  reason?: string;
}

interface AppContextType {
  cart: OrderItem[];
  addToCart: (item: MenuItem, qty: number) => void;
  updateQty: (itemId: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  draft: DraftBooking;
  setDraft: React.Dispatch<React.SetStateAction<DraftBooking>>;
  checkAvailability: (time: string, guests: number, date?: string) => AvailabilityResult;
  bookings: Booking[];
  confirmBooking: () => Booking;
  cancelBooking: (id: number) => void;
  rescheduleBooking: (id: number, newTime: string) => { ok: boolean; message: string };
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [nextId, setNextId] = useState(1);

  const [draft, setDraft] = useState<DraftBooking>({
    date: 'Fri, Dec 18',
    time: '18:00',
    guests: 4,
    name: '',
    phone: '+998 ',
    tableNumber: null,
  });

  const addToCart = (item: MenuItem, qty: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menuItem.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItem.id === item.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { menuItem: item, quantity: qty }];
    });
  };

  const updateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.menuItem.id === itemId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);

  const getAlternatives = (date: string, blockedTime: string, excludeId?: number) => {
    const target = toMinutes(blockedTime);
    return TIME_SLOTS.filter(
      (slot) =>
        slot !== blockedTime &&
        !bookings.some(
          (b) =>
            b.id !== excludeId &&
            b.date === date &&
            b.time === slot &&
            b.status === 'confirmed'
        )
    )
      .sort((a, b) => Math.abs(toMinutes(a) - target) - Math.abs(toMinutes(b) - target))
      .slice(0, 2);
  };

  const checkAvailability = (time: string, guests: number, date?: string): AvailabilityResult => {
    const targetDate = date ?? draft.date;
    const taken = bookings.some(
      (b) => b.date === targetDate && b.time === time && b.status === 'confirmed'
    );
    if (taken) {
      return {
        free: false,
        alternatives: getAlternatives(targetDate, time),
        reason: `Full at ${time} on ${targetDate}`,
      };
    }
    const table =
      TABLES.find((t) => t.number === 6 && t.seats >= guests) ||
      TABLES.find((t) => t.seats >= guests);

    if (!table) {
      return {
        free: false,
        alternatives: [],
        reason: 'Max 6 guests per table.',
      };
    }
    return { free: true, tableNumber: table.number };
  };

  const confirmBooking = (): Booking => {
    const kitchenStartTime = computeKitchenStartTime(draft.time, cart);
    const newBooking: Booking = {
      id: nextId,
      customerName: draft.name || 'Guest',
      customerPhone: draft.phone,
      date: draft.date,
      time: draft.time,
      guests: draft.guests,
      tableNumber: draft.tableNumber ?? 6,
      status: 'confirmed',
      preOrder: { items: [...cart], notes: '' },
      total: cartTotal,
      kitchenStartTime,
    };
    setBookings((prev) => [newBooking, ...prev]);
    setNextId((id) => id + 1);
    setCart([]);
    return newBooking;
  };

  const cancelBooking = (id: number) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
    );
  };

  const rescheduleBooking = (id: number, newTime: string) => {
    const target = bookings.find((b) => b.id === id);
    if (!target) return { ok: false, message: 'Booking not found.' };
    if (target.time === newTime) return { ok: true, message: '' };

    const taken = bookings.some(
      (b) =>
        b.id !== id &&
        b.date === target.date &&
        b.time === newTime &&
        b.status === 'confirmed'
    );
    if (taken) {
      return { ok: false, message: `${newTime} is already booked on ${target.date}.` };
    }

    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              time: newTime,
              kitchenStartTime: computeKitchenStartTime(newTime, b.preOrder.items),
            }
          : b
      )
    );
    return { ok: true, message: `Updated to ${newTime}.` };
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        clearCart,
        cartCount,
        cartTotal,
        draft,
        setDraft,
        checkAvailability,
        bookings,
        confirmBooking,
        cancelBooking,
        rescheduleBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
