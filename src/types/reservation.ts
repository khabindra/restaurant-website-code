export type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;       // YYYY-MM-DD
  time: string;       // HH:mm
  guests: number;
  notes?: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt?: string;
};