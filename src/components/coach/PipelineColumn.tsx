'use client';

import { Prospect, PipelineStage } from '@/lib/api/recruiting';
import { PIPELINE_COLORS } from '@/lib/constants/recruitingColors';
import { ProspectCard } from './ProspectCard';

interface PipelineColumnProps {
  stage: PipelineStage;
  prospects: Prospect[];
  onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLDivElement>, stage: PipelineStage) => void;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>, prospectId: string) => void;
}

export function PipelineColumn({
  stage,
  prospects,
  onDragOver,
  onDrop,
  onDragStart,
}: PipelineColumnProps) {
  const stageColor = PIPELINE_COLORS[stage];

  return (
    <div className="min-w-[320px] flex flex-col">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white">{stageColor.label}</h2>
        <span
          className="rounded-full border px-2 py-1 text-xs font-bold"
          style={{ borderColor: stageColor.hex, color: stageColor.hex, backgroundColor: `${stageColor.hex}1A` }}
        >
          {prospects.length}
        </span>
      </div>

      {/* Droppable Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.classList.add('border-[#5EFF6E]');
          onDragOver?.(e);
        }}
        onDragLeave={(e) => {
          e.currentTarget.classList.remove('border-[#5EFF6E]');
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.currentTarget.classList.remove('border-[#5EFF6E]');
          onDrop?.(e, stage);
        }}
        className="min-h-[400px] rounded-lg border border-[#1f1f1f] bg-[#0d0d0d] p-3 space-y-3 transition-colors flex-1 flex flex-col"
      >
        {prospects.length === 0 ? (
          <div className="text-center py-8 text-[#6b7280] flex items-center justify-center flex-1">
            <div>
              <p className="text-sm">No prospects in this stage</p>
              <p className="text-xs mt-1">Drag from another column</p>
            </div>
          </div>
        ) : (
          prospects.map((prospect) => (
            <div
              key={prospect.athleteId}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('prospectId', prospect.athleteId);
                onDragStart?.(e, prospect.athleteId);
              }}
              className="cursor-move hover:opacity-80 transition-opacity"
            >
              <ProspectCard prospect={prospect} stage={stage} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
