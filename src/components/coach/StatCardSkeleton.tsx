'use client';

interface StatCardSkeletonProps {
  size?: 'small' | 'large';
  count?: number;
}

export function StatCardSkeleton({ size = 'small', count = 1 }: StatCardSkeletonProps) {
  const sizeClasses = size === 'large' ? 'w-full max-w-2xl' : 'min-w-[180px] flex-1';
  const cards = Array.from({ length: count });

  return (
    <>
      {cards.map((_, i) => (
        <div key={i} className={`${sizeClasses} rounded-lg border border-l-4 border-[#1f1f1f] border-l-[#2f2f2f] bg-[#111111] p-5`}>
          <div className="space-y-3">
            <div className="h-4 bg-[#1f1f1f] rounded w-24 animate-pulse" />
            <div className="h-8 bg-[#1f1f1f] rounded w-16 animate-pulse" />
          </div>
        </div>
      ))}
    </>
  );
}
