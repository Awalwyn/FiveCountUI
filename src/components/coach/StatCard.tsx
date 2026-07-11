'use client';

import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value?: string | number;
  accentColor?: string;
  onClick?: () => void;
  children?: ReactNode;
  size?: 'small' | 'large';
}

export function StatCard({
  label,
  value,
  accentColor = '#5EFF6E',
  onClick,
  children,
  size = 'small',
}: StatCardProps) {
  const sizeClasses = size === 'large' ? 'w-full max-w-2xl' : 'min-w-[180px] flex-1';

  return (
    <div
      className={`${sizeClasses} rounded-lg border border-[#1f1f1f] bg-[#111111] p-5 transition-colors ${
        onClick ? 'cursor-pointer hover:border-[#5EFF6E]/60 hover:bg-[#141414]' : ''
      }`}
      style={{ borderLeft: `4px solid ${accentColor}` }}
      onClick={onClick}
    >
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#a0a0a0]">{label}</h3>
      {children || <p className="font-display text-4xl text-white">{value}</p>}
    </div>
  );
}
