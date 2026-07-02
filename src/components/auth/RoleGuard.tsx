'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import type { UserRole } from '@/contexts/AuthContext';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: ReactNode;
}

export function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const router = useRouter();
  const { role, isLoading } = useAuth();
  const isAllowed = allowedRoles.includes(role);

  useEffect(() => {
    if (!isLoading && !isAllowed) {
      router.replace('/dashboard/dashboard');
    }
  }, [isAllowed, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAllowed) {
    return (
      <div className="rounded-lg border border-[#2f2f2f] bg-[#111111] p-6 text-center">
        <h1 className="heading-display mb-2 text-2xl text-white">Redirecting</h1>
        <p className="text-sm text-gray-400">This area is not available for your account type.</p>
      </div>
    );
  }

  return <>{children}</>;
}
