'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  searchAthletes,
  AthleteSearchResult,
} from '@/lib/api/athletes';
import { EventType } from '@/lib/api/competitions';
import { Filter, MapPin, Search, Star } from 'lucide-react';

const STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
];

const EVENTS: EventType[] = [
  'FLOOR',
  'POMMEL_HORSE',
  'RINGS',
  'VAULT',
  'PARALLEL_BARS',
  'HIGH_BAR',
  'ALL_AROUND',
];

const EVENT_DISPLAY_NAMES: Record<EventType, string> = {
  ALL_AROUND: 'All Around',
  FLOOR: 'Floor Exercise',
  POMMEL_HORSE: 'Pommel Horse',
  RINGS: 'Rings',
  VAULT: 'Vault',
  PARALLEL_BARS: 'Parallel Bars',
  HIGH_BAR: 'High Bar',
};


export default function AthletesSearchPage() {
  // Filter state
  const [gradYear, setGradYear] = useState<number | undefined>();
  const [state, setState] = useState<string | undefined>();
  const [event, setEvent] = useState<EventType | undefined>();
  const [searchTerm, setSearchTerm] = useState('');

  // Results state
  const [results, setResults] = useState<AthleteSearchResult[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pageSize = 12;
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => currentYear + i);

  // Search function
  const handleSearch = async (page = 0) => {
    try {
      setLoading(true);
      setError(null);
      const data = await searchAthletes(gradYear, state, event, page, pageSize);
      setResults(data.content);
      setTotalPages(data.totalPages);
      setCurrentPage(page);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to search athletes'
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial load - show all athletes
  useEffect(() => {
    handleSearch(0);
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5 pb-6 border-b border-[#1f1f1f]">
        <div>
          <h1 className="heading-display text-4xl text-white mb-2">Find Athletes</h1>
          <p className="text-[#a0a0a0]">{results.length} athletes match your criteria</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full xl:max-w-2xl">
          <label className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7f8794]" />
            <input
              type="text"
              placeholder="Search by name or club..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-[#1f1f1f] bg-[#111111] py-3.5 pl-12 pr-4 text-sm font-semibold text-white outline-none transition-colors placeholder:text-[#777777] focus:border-[#5EFF6E]"
            />
          </label>
          <button className="btn-secondary flex items-center justify-center gap-2 px-5 py-3.5">
            <Filter size={18} />
            Filters
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex gap-3 flex-wrap rounded-lg border border-[#1f1f1f] bg-[#111111] p-4">
          {/* Grad Year */}
          <select
            value={gradYear || ''}
            onChange={(e) => {
              setGradYear(e.target.value ? parseInt(e.target.value) : undefined);
              handleSearch(0);
            }}
            className="input-field min-w-40 text-sm"
          >
            <option value="">All Grad Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          {/* State */}
          <select
            value={state || ''}
            onChange={(e) => {
              setState(e.target.value || undefined);
              handleSearch(0);
            }}
            className="input-field min-w-40 text-sm"
          >
            <option value="">All States</option>
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          {/* Event */}
          <select
            value={event || ''}
            onChange={(e) => {
              setEvent((e.target.value as EventType) || undefined);
              handleSearch(0);
            }}
            className="input-field min-w-40 text-sm"
          >
            <option value="">All Events</option>
            {EVENTS.map((e) => (
              <option key={e} value={e}>
                {EVENT_DISPLAY_NAMES[e]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 text-red-400 mb-6">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <span className="spinner"></span>
        </div>
      )}

      {/* Results Grid */}
      {!loading && results.length > 0 && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
            {results.map((athlete) => {
              const initials = `${athlete.firstName[0]}${athlete.lastName[0]}`.toUpperCase();
              return (
                <Link
                  key={athlete.id}
                  href={`/athletes/${athlete.id}`}
                  className="relative overflow-hidden rounded-lg border border-[#1f1f1f] bg-[#111111] p-5 transition-colors hover:border-[#5EFF6E] group"
                >
                  <span className="absolute right-4 top-4 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
                    Open
                  </span>

                  <div className="flex items-start gap-4">
                    <div className="relative shrink-0">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#16391d]">
                        <span className="text-2xl font-bold text-[#5EFF6E]">
                          {initials}
                        </span>
                      </div>
                      {athlete.gradYear && (
                        <span className="absolute -bottom-1 right-0 rounded-full bg-[#0a0a0a] border border-[#1f1f1f] px-2 py-1 text-[11px] font-bold text-white">
                          {athlete.gradYear}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 pr-16">
                      <h3 className="font-semibold text-lg leading-tight text-white transition-colors group-hover:text-[#5EFF6E]">
                        {athlete.firstName} {athlete.lastName}
                      </h3>
                      <p className="text-sm text-[#a0a0a0] truncate mt-1">{athlete.clubName}</p>
                      <p className="text-xs text-[#7f8794] flex items-center gap-1.5 mt-3">
                        <MapPin size={14} />
                        {athlete.city}, {athlete.state}
                      </p>

                      <div className="flex items-center gap-2 mt-4">
                        <Star size={18} className="text-[#5EFF6E]" />
                        <span className="font-semibold text-white">
                          {athlete.topEvents?.find(e => e.event === 'ALL_AROUND')?.averageScore.toFixed(3) || '—'}
                        </span>
                        <span className="text-sm text-[#7f8794]">AA Avg</span>
                      </div>

                      {athlete.topEvents && athlete.topEvents.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {athlete.topEvents.slice(0, 2).map((eventStat) => (
                            <span key={eventStat.event} className="rounded-md bg-[#1a1a1a] px-3 py-1.5 text-xs font-semibold text-[#a0a0a0]">
                              <span className="text-[#5EFF6E]">{formatEvent(eventStat.event)}</span> {eventStat.averageScore.toFixed(2)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                onClick={() => handleSearch(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0 || loading}
                className="btn-secondary px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                  const pageNum =
                    totalPages <= 5
                      ? i
                      : Math.max(0, Math.min(currentPage - 2, totalPages - 5)) + i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handleSearch(pageNum)}
                      className={`px-3 py-2 rounded transition ${
                        pageNum === currentPage
                          ? 'bg-[#5EFF6E] text-black font-bold'
                          : 'bg-[#1f1f1f] text-white hover:bg-[#2a2a2a]'
                      }`}
                    >
                      {pageNum + 1}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => handleSearch(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage >= totalPages - 1 || loading}
                className="btn-secondary px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Empty State */}
      {!loading && results.length === 0 && !error && (
        <div className="bg-[#111111] border border-[#1f1f1f] rounded-lg p-12 text-center">
          <p className="text-gray-400 mb-4">
            {gradYear || state || event
              ? 'No athletes found matching your filters'
              : 'No athletes yet. Check back soon!'}
          </p>
          {(gradYear || state || event) && (
            <button
              onClick={() => {
                setGradYear(undefined);
                setState(undefined);
                setEvent(undefined);
                handleSearch(0);
              }}
              className="btn-primary inline-block"
            >
              Clear Filters and Try Again
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function formatEvent(event: string) {
  const eventLabels: Record<string, string> = {
    ALL_AROUND: 'AA',
    FLOOR: 'FX',
    HIGH_BAR: 'HB',
    PARALLEL_BARS: 'PB',
    POMMEL_HORSE: 'PH',
    RINGS: 'SR',
    VAULT: 'VT',
  };

  return eventLabels[event] ?? event;
}
