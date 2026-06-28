'use client';

import { useState } from 'react';
import Sidebar from '../Sidebar';
import Topbar from '../Topbar';



export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // State to track if sidebar is collapsed (w-20) or expanded (w-64)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-stone-50">
      {/* Mobile Overlay Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* The Fixed Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        isCollapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)}
        onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* 
        THE FIX: 
        We add `lg:pl-20` when collapsed (w-20 = 5rem = 80px)
        We add `lg:pl-64` when expanded (w-64 = 16rem = 256px)
        This pushes the main content out from under the fixed sidebar.
      */}
      <div className={`flex flex-1 flex-col overflow-hidden transition-[padding] duration-300 ease-in-out ${
        sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      }`}>
        {/* The Topbar will now start exactly where the sidebar ends */}
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        
        {/* Main Content Area with premium padding */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}