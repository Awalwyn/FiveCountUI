'use client';

import Link from 'next/link';
import { Prospect, PipelineStage } from '@/lib/api/recruiting';
import { PIPELINE_COLORS } from '@/lib/constants/recruitingColors';
import { MapPin, Star } from 'lucide-react';

interface ProspectCardProps {
  prospect: Prospect;
  stage: PipelineStage;
}

export function ProspectCard({ prospect, stage }: ProspectCardProps) {
  const names = prospect.name.split(' ');
  const initials = `${names[0]?.[0] || ''}${names[1]?.[0] || ''}`.toUpperCase();
  const stageColor = PIPELINE_COLORS[stage];

  return (
    <Link href={`/dashboard/athletes/${prospect.athleteId}`}>
      <div
        className="border-l-4 bg-[#111111] border border-[#1f1f1f] rounded-lg p-3 cursor-pointer hover:border-[#5EFF6E] transition-colors space-y-3"
        style={{ borderLeftColor: stageColor.hex }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-[#5EFF6E] bg-[#16391d]"
          >
            {initials}
          </div>
          <h3 className="font-semibold text-sm text-white truncate">
            {prospect.name}
          </h3>
        </div>

        <p className="text-xs text-[#7f8794] flex items-center gap-1.5">
          <MapPin size={13} />
          Class of {prospect.gradYear} · {prospect.state}
        </p>

        <div className="border-t border-[#1f1f1f]" />

        <div className="space-y-1">
          <p className="text-sm text-[#a0a0a0]">
            <span className="font-semibold text-[#5EFF6E]">{prospect.topEvent}</span>
            <span> {prospect.topEventScore.toFixed(1)}</span>
          </p>

          <p className="text-xs font-semibold text-white flex items-center gap-1.5">
            <Star size={13} className="text-[#5EFF6E]" />
            AA: {prospect.allAroundAvg.toFixed(1)}
          </p>
        </div>
      </div>
    </Link>
  );
}
