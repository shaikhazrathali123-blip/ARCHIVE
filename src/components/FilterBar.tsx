import React from 'react';
import { X, Check, RefreshCw, Filter } from 'lucide-react';
import { FilterState, PosterCategory, AspectRatio } from '../types';

interface FilterBarProps {
  isOpen: boolean;
  onClose: () => void;
  filterState: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalResults: number;
}

const CATEGORIES: PosterCategory[] = [
  'All',
  'Architectural',
  'Typography',
  'Abstract Geometry',
  'Minimalist Botanicals',
  'Monochrome Portraits',
  'Dark Moody Landscapes'
];

const ASPECT_RATIOS: AspectRatio[] = [
  'All',
  '3:4 Portrait',
  '1:1 Square',
  '16:9 Cinema'
];

export const FilterBar: React.FC<FilterBarProps> = ({
  isOpen,
  onClose,
  filterState,
  onFilterChange,
  onResetFilters,
  totalResults
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-out Filter Panel */}
      <div className="w-full max-w-md bg-black border-l border-neutral-900 text-white h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-neutral-900">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-white" />
              <h3 className="text-sm tracking-[0.25em] uppercase font-light">FILTER ARCHIVE</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Category Section */}
          <div className="py-6 border-b border-neutral-900">
            <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase block mb-3">
              CATEGORY
            </span>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onFilterChange({ category: cat })}
                  className={`w-full text-left py-2 px-3 text-xs uppercase tracking-[0.15em] flex items-center justify-between transition-colors ${
                    filterState.category === cat
                      ? 'bg-neutral-900 text-white font-medium border-l-2 border-white'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-950'
                  }`}
                >
                  <span>{cat === 'All' ? 'ALL CATEGORIES' : cat}</span>
                  {filterState.category === cat && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio Section */}
          <div className="py-6 border-b border-neutral-900">
            <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase block mb-3">
              ASPECT RATIO
            </span>
            <div className="grid grid-cols-2 gap-2">
              {ASPECT_RATIOS.map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => onFilterChange({ aspectRatio: ratio })}
                  className={`py-2 px-3 text-xs uppercase tracking-widest text-center border transition-all ${
                    filterState.aspectRatio === ratio
                      ? 'bg-white text-black border-white font-medium'
                      : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Range Slider */}
          <div className="py-6 border-b border-neutral-900">
            <div className="flex justify-between text-[10px] tracking-[0.25em] text-neutral-500 uppercase mb-3">
              <span>MAX BASE PRICE</span>
              <span className="text-white font-mono">${filterState.maxPrice}</span>
            </div>
            <input
              type="range"
              min="30"
              max="60"
              step="1"
              value={filterState.maxPrice}
              onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
              className="w-full accent-white bg-neutral-900 h-1 rounded-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-neutral-600 mt-1">
              <span>$30</span>
              <span>$60</span>
            </div>
          </div>

          {/* Sort By Section */}
          <div className="py-6 border-b border-neutral-900">
            <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase block mb-3">
              SORT ORDER
            </span>
            <select
              value={filterState.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
              className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white uppercase tracking-wider py-2.5 px-3 focus:outline-none focus:border-white"
            >
              <option value="featured">CURATED FEATURED</option>
              <option value="price-asc">PRICE: LOW TO HIGH</option>
              <option value="price-desc">PRICE: HIGH TO LOW</option>
              <option value="newest">NEWEST ARCHIVAL RELEASES</option>
            </select>
          </div>

          {/* Toggle Limited Edition Only */}
          <div className="py-6 border-b border-neutral-900 flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-neutral-300">
              LIMITED EDITIONS ONLY
            </span>
            <button
              onClick={() => onFilterChange({ onlyLimited: !filterState.onlyLimited })}
              className={`w-10 h-5 flex items-center p-0.5 transition-colors border ${
                filterState.onlyLimited ? 'bg-white border-white justify-end' : 'bg-neutral-900 border-neutral-800 justify-start'
              }`}
            >
              <div className={`w-3.5 h-3.5 ${filterState.onlyLimited ? 'bg-black' : 'bg-neutral-500'}`} />
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-neutral-900 space-y-3">
          <button
            onClick={onClose}
            className="w-full bg-white text-black py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-neutral-200 transition-colors"
          >
            SHOW {totalResults} POSTERS
          </button>
          <button
            onClick={onResetFilters}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs uppercase tracking-[0.2em] text-neutral-500 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>RESET FILTERS</span>
          </button>
        </div>
      </div>
    </div>
  );
};
