import Card from './ui/Card';

export default function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <Card className="flex items-start justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{title}</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900">{value}</p>
      </div>
      <div className="rounded-2xl bg-stone-50 p-3 text-stone-600">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2 C6.48 2 2 6.48 2 12 C2 17.52 6.48 22 12 22 C17.52 22 22 17.52 22 12 C22 6.48 17.52 2 12 2 Z" />
        </svg>
      </div>
    </Card>
  );
}