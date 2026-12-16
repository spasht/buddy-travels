import React from 'react';
import { Search, X } from 'lucide-react';
import type { VisaFilterCategory } from '../../types';
import { VISA_FILTER_CATEGORIES } from '../../config/visaServices';

interface VisaSearchProps {
  query: string;
  onQueryChange: (val: string) => void;
  selectedCategory: VisaFilterCategory;
  onCategoryChange: (cat: VisaFilterCategory) => void;
  resultCount: number;
}

export const VisaSearch: React.FC<VisaSearchProps> = ({
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  resultCount,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search visa destination..."
            aria-label="Search visa destination"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm font-medium text-navy placeholder:text-slate-400 transition-colors focus:border-ocean focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-navy"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter visa services by assistance category"
          className="flex flex-wrap items-center gap-2"
        >
          {VISA_FILTER_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                aria-pressed={isActive}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-slate-200 bg-warmwhite text-ink hover:border-ocean/50 hover:text-ocean'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-xs text-muted">
        Showing <strong className="font-semibold text-navy">{resultCount}</strong> visa &amp; travel authorization service{resultCount === 1 ? '' : 's'}.
      </p>
    </div>
  );
};
