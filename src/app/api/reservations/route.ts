import { NextResponse } from 'next/server';
import { reservations } from '@/data/reservation';
import { Reservation } from '@/types/reservation';

// GET /api/reservations
export async function GET() {
  return NextResponse.json(reservations);
}

// POST /api/reservations
export async function POST(request: Request) {
  const body = await request.json();

  const newReservation: Reservation = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'pending',
    ...body,
  };

  reservations.push(newReservation); // in-memory mock

  return NextResponse.json(newReservation, { status: 201 });
}