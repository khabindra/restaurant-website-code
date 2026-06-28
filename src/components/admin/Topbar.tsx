'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-stone-200/60 bg-white/80 backdrop-blur-md px-4 md:px-6">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 lg:hidden">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
        </button>
        
        <div className="hidden sm:flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 w-64 focus-within:border-stone-400 focus-within:ring-2 focus-within:ring-stone-100 transition-all">
          <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input type="text" placeholder="Search anything..." className="w-full border-0 bg-transparent text-sm text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-0" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-xl text-stone-500 hover:bg-stone-100 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-stone-50 transition-colors"
          >
            <div className="h-8 w-8 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600">A</div>
            <svg className="w-4 h-4 text-stone-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </button>

          {/* Fixed Dropdown Animation */}
          <div className={`absolute right-0 mt-2 w-56 rounded-2xl border border-stone-200/60 bg-white shadow-lg py-2 transition-all duration-200 ${
            profileOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'
          }`}>
            <div className="px-4 py-2 border-b border-stone-100">
              <p className="text-sm font-medium text-stone-900">Admin User</p>
              <p className="text-xs text-stone-500">admin@labellacucina.com</p>
            </div>
            <Link href="/dashboard/settings" className="block px-4 py-2 text-sm text-stone-600 hover:bg-stone-50 transition-colors">Settings</Link>
            <Link href="/login" className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">Sign out</Link>
          </div>
        </div>
      </div>
    </header>
  );
}