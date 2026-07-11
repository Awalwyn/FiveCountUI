'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentType } from 'react';
import { FEATURES } from '@/lib/features';
import { SponsorBanner } from '@/components/SponsorBanner';
import { useAuth } from '@/hooks/useAuth';
import { useMessages } from '@/contexts/MessagesContext';
import {
  LayoutDashboard,
  Medal,
  MessageSquare,
  TrendingUp,
  User,
  Users,
  Zap,
} from 'lucide-react';

interface NavLink {
  href: string;
  label: string;
  show: boolean;
  icon: ComponentType<{ size?: number; className?: string }>;
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const { role } = useAuth();
  const { totalUnread } = useMessages();

  const navLinks: NavLink[] = role === 'COACH'
    ? [
        { href: '/dashboard/dashboard', label: 'Dashboard', show: true, icon: LayoutDashboard },
        { href: '/dashboard/athletes', label: 'Find Athletes', show: true, icon: Users },
        { href: '/dashboard/recruiting', label: 'Recruiting', show: true, icon: Zap },
        { href: '/dashboard/roster', label: 'My Roster', show: true, icon: Medal },
        { href: '/dashboard/feed', label: 'Feed', show: true, icon: TrendingUp },
        { href: '/dashboard/messages', label: 'Messages', show: true, icon: MessageSquare },
        { href: '/dashboard/profile', label: 'Profile', show: true, icon: User },
      ]
    : [
        { href: '/dashboard/dashboard', label: 'Dashboard', show: true, icon: LayoutDashboard },
        { href: '/dashboard/profile', label: 'Profile', show: true, icon: User },
        { href: '/dashboard/competitions', label: 'Results', show: true, icon: Medal },
        { href: '/dashboard/feed', label: 'Feed', show: true, icon: TrendingUp },
        { href: '/dashboard/athletes', label: 'Athletes', show: FEATURES.SEARCH, icon: Users },
        { href: '/dashboard/messages', label: 'Messages', show: true, icon: MessageSquare },
      ];

  return (
    <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-[#1f1f1f] bg-[#0a0a0a] flex flex-col">
      <nav className="flex gap-2 overflow-x-auto px-4 py-3 md:flex-1 md:flex-col md:space-y-1 md:overflow-visible md:py-6">
        {navLinks.map(({ href, label, show, icon: Icon }) =>
          show ? (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center justify-between gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-colors text-sm font-medium ${
                pathname === href || pathname.startsWith(`${href}/`)
                  ? 'bg-[#1f1f1f] text-[#5EFF6E]'
                  : 'text-[#a0a0a0] hover:text-white hover:bg-[#111111]'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2 md:gap-3">
                <Icon size={18} className="shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              {label === 'Messages' && totalUnread > 0 && (
                <span className="bg-[#5EFF6E] text-black text-xs rounded-full px-2 py-0.5 font-semibold">
                  {totalUnread}
                </span>
              )}
            </Link>
          ) : null
        )}
      </nav>

      {/* Sponsor Banner */}
      <SponsorBanner />

      <div className="hidden border-t border-[#1f1f1f] p-6 md:block">
        <p className="text-xs text-gray-600">© 2026 FiveCount</p>
      </div>
    </aside>
  );
}
