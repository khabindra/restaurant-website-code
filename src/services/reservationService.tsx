import { Reservation } from '@/types/reservation';

export async function getReservations(): Promise<Reservation[]> {
  const res = await fetch('/api/reservations');
  if (!res.ok) throw new Error('Failed to fetch reservations');
  return res.json();
}

export async function createReservation(
  data: Omit<Reservation, 'id' | 'createdAt' | 'status'>
) {
  const res = await fetch('/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create reservation');
  return res.json() as Promise<Reservation>;
}