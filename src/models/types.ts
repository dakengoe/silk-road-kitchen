export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export interface MenuItem {
  id: string;
  name: string;
  category: 'Main' | 'Salads';
  price: number; // in UZS
  prepTime: number; // in minutes
  description: string;
  isAvailable: boolean;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface PreOrder {
  items: OrderItem[];
  notes: string;
}

export interface Table {
  number: number;
  seats: number;
}

export interface Booking {
  id: number;
  customerName: string;
  customerPhone: string;
  date: string; // e.g. "Fri, Dec 18"
  time: string; // e.g. "18:00"
  guests: number;
  tableNumber: number;
  status: BookingStatus;
  preOrder: PreOrder;
  total: number;
  kitchenStartTime: string; // computed from arrival - max prepTime
}
