'use client';

import { ReactNode } from 'react';
import { MessagesProvider } from '@/contexts/MessagesContext';
import { DashboardHeader } from './DashboardHeader';
import { DashboardSidebar } from './DashboardSidebar';

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <MessagesProvider>
      <div className="flex h-screen flex-col bg-[#0a0a0a] md:flex-row">
        <DashboardSidebar />
        <div className="min-w-0 flex-1 flex flex-col overflow-hidden">
          <DashboardHeader />
          <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </MessagesProvider>
  );
}
