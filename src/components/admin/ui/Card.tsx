import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function Card({
  className,
  children,
  padding = true,
}: {
  className?: string;
  children: ReactNode;
  padding?: boolean;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-stone-200/60 bg-white shadow-sm transition-all duration-200 hover:shadow-md',
        padding && 'p-6',
        className
      )}
    >
      {children}
    </div>
  );
}