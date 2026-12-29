export interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  description: string;
  popular?: boolean;
  includes?: string[];
  category?: 'haircut' | 'beard' | 'combo' | string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  avatarUrl: string;
  bio?: string;
}

export type TimeRangeCategory = 'morning' | 'afternoon' | 'evening';

export interface TimeSlot {
  time: string; // e.g. "08:30"
  period: 'AM' | 'PM';
  category: TimeRangeCategory;
  available: boolean;
}

export interface DateOption {
  id: string;
  label: string; // e.g. "Today", "Tomorrow", "Fri 24 Jul"
  dateFormatted: string; // e.g. "Friday, 24 July 2026"
  isToday?: boolean;
}

export interface BookingDetails {
  service: Service | null;
  barber: Barber | null;
  date: DateOption | null;
  timeSlot: TimeSlot | null;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  drinkPreference: string;
  specialNotes: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  size: string;
  description: string;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  relativeTime: string;
  text: string;
  verifiedLocal: boolean;
}

export interface OpeningHour {
  day: string;
  hours: string;
  note?: string;
  isToday?: boolean;
}
