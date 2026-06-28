// src/components/public/MenuCard.tsx
import { MenuItem } from '@/types/menu';
import Card from '@/components/ui/Card';

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Card className="flex flex-col">
      {item.image && (
        // Using a plain <img> is fine for learning. Later, switch to next/image for optimization.
        <img
          src={item.image}
          alt={item.name}
          className="h-48 w-full rounded-t-lg object-cover"
        />
      )}
      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between">
          <h3 className="text-base font-semibold">{item.name}</h3>
          <span className="text-sm font-semibold text-amber-700">
            Rs. {item.price}
          </span>
        </div>
        <p className="mt-1 flex-1 text-sm text-neutral-600">
          {item.description}
        </p>
      </div>
    </Card>
  );
}