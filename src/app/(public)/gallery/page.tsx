import GalleryGrid from '@/components/public/GalleryGrid';
import { galleryImages } from '@/data/gallery';

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Gallery</h1>
      <p className="mt-2 text-neutral-600">
        A peek inside our restaurant and the dishes we love.
      </p>
      <div className="mt-8">
        <GalleryGrid images={galleryImages} />
      </div>
    </section>
  );
}