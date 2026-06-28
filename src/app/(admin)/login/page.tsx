import Button from '@/components/admin/ui/Button';
import Input from '@/components/admin/ui/Input';
import Link from 'next/link';
import { SITE_NAME } from '@/lib/constants';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm">
        <div className="mb-12 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">{SITE_NAME}</h1>
          <p className="mt-2 text-xs font-medium uppercase tracking-widest text-stone-400">Administration</p>
        </div>

        <form className="space-y-6">
          <Input id="email" label="Email Address" type="email" placeholder="admin@example.com" />
          <Input id="password" label="Password" type="password" placeholder="••••••••" />
          <Button type="submit" className="w-full bg-stone-900 hover:bg-stone-800 py-3 text-xs font-semibold uppercase tracking-widest">Sign In</Button>
        </form>

        <p className="mt-12 text-center text-xs text-stone-400">
          <Link href="/" className="border-b border-stone-300 pb-0.5 hover:border-stone-900 transition-colors">← Back to public website</Link>
        </p>
      </div>
    </div>
  );
}