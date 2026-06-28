import { NextResponse } from 'next/server';
import { contactMessages } from '@/data/contacts';
import { ContactMessage } from '@/types/contact';

export async function GET() {
  return NextResponse.json(contactMessages);
}

export async function POST(request: Request) {
  const body = await request.json();

  const msg: ContactMessage = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...body,
  };

  contactMessages.push(msg);

  return NextResponse.json(msg, { status: 201 });
}