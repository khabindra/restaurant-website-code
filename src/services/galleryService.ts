import { GalleryImage } from '@/types/gallery';

export async function getGallery(): Promise<GalleryImage[]> {
  const res = await fetch('/api/gallery');
  if (!res.ok) throw new Error('Failed to fetch gallery');
  return res.json();
}