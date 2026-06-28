import { NextResponse } from 'next/server';
import { galleryImages } from '@/data/gallery';

export async function GET() {
  return NextResponse.json(galleryImages);
}