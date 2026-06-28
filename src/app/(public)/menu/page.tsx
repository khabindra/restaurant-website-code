import MenuCard from '@/components/public/MenuCard';
import { menuItems } from '@/data/menu';

export default function MenuPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Our menu</h1>
      <p className="mt-2 text-neutral-600">
        Explore our selection of dishes prepared with the freshest ingredients.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {menuItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}