'use client';

import { useEffect, useState } from 'react';
import { Reservation } from '@/types/reservation';
import { getReservations } from '@/services/reservationService';

// 1. Typed explicitly using Reservation['status'] to match your type definition
const statusStyles: Record<NonNullable<Reservation['status']>, string> = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
  completed: 'bg-green-50 text-green-700 border-green-200',
};

export default function ReservationTable() {
  const [items, setItems] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReservations()
      .then(setItems)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="rounded-2xl border border-stone-200/60 bg-white shadow-sm overflow-hidden">
      {loading ? (
        <div className="p-10 text-center text-sm text-stone-400 italic">Loading reservations...</div>
      ) : !items.length ? (
        <div className="p-10 text-center text-sm text-stone-400 italic">No reservations found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-stone-50/80 backdrop-blur-sm border-b border-stone-200/60">
              <tr>
                {['Guest', 'Date', 'Time', 'Party', 'Status', ''].map((h) => (
                  <th key={h} className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-stone-500 last:text-right">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {items.map((r) => (
                <tr key={r.id} className="transition-colors hover:bg-stone-50/50">
                  <td className="px-6 py-4 font-medium text-stone-800">{r.name}</td>
                  <td className="px-6 py-4 text-stone-500 tabular-nums">{r.date}</td>
                  <td className="px-6 py-4 text-stone-500 tabular-nums">{r.time}</td>
                  <td className="px-6 py-4 text-stone-500">{r.guests} pax</td>
                  <td className="px-6 py-4">
                    {/* 2. Simplified lookup using the exact type-safe status fallback */}
                    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusStyles[r.status ?? 'pending']}`}>
                      {r.status ?? 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-stone-400 hover:text-stone-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
  