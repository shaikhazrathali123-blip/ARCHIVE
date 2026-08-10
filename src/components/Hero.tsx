import React from 'react';
import { Grid, LayoutGrid, Columns } from 'lucide-react';
import { PosterCategory } from '../types';

interface HeroProps {
  totalCount: number;
  activeCategory: PosterCategory;
  onSelectCategory: (category: PosterCategory) => void;
  gridColumns: 1 | 2 | 3;
  setGridColumns: (cols: 1 | 2 | 3) => void;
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

export const Hero: React.FC<HeroProps> = ({
  totalCount,
  activeCategory,
  onSelectCategory,
  gridColumns,
  setGridColumns
}) => {
  return (
    <section className="bg-black text-white border-b border-neutral-900 pb-4 px-4 sm:px-8 pt-4">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* Single High-Impact Editorial Photo & Text Hero Banner */}
        <div className="relative w-full h-48 sm:h-72 md:h-80 bg-neutral-950 border border-neutral-900 overflow-hidden flex items-center justify-center text-center p-6">
          <img
            src="https://i.pinimg.com/1200x/31/a6/d4/31a6d4ba24840935095646679961557f.jpg"
            alt="Archival Poster Collection"
            className="absolute inset-0 w-full h-full object-cover  opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30 pointer-events-none" />

          {/* Single Bold Overlay Text */}
          <div className="relative z-10 space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extralight tracking-[0.25em] uppercase font-serif text-white">
              ARCHIVAL POSTER COLLECTION
            </h1>
          </div>
        </div>

        {/* Minimal Sub-Bar: Categories Navigation & Grid View Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          
          {/* Category Navigation Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`whitespace-nowrap px-3 py-1 text-[10px] uppercase tracking-[0.18em] transition-all border ${
                  activeCategory === cat
                    ? 'bg-white text-black border-white font-bold'
                    : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-700 hover:text-white'
                }`}
              >
                {cat === 'All' ? 'ALL ARCHIVES' : cat}
              </button>
            ))}
          </div>

          {/* Grid Layout Switcher (1 COL / 2 COL / 3 COL) */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-900">
            <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase sm:hidden">
              {totalCount} POSTERS
            </span>
            
            <div className="flex items-center gap-1 bg-neutral-950 border border-neutral-800 p-0.5">
              <button
                onClick={() => setGridColumns(1)}
                className={`flex items-center gap-1 px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider transition-all ${
                  gridColumns === 1
                    ? 'bg-white text-black font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Single Column Layout"
              >
                <Columns className="w-3 h-3" />
                <span>1 COL</span>
              </button>

              <button
                onClick={() => setGridColumns(2)}
                className={`flex items-center gap-1 px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider transition-all ${
                  gridColumns === 2
                    ? 'bg-white text-black font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Double Column Layout"
              >
                <Grid className="w-3 h-3" />
                <span>2 COL</span>
              </button>

              <button
                onClick={() => setGridColumns(3)}
                className={`hidden md:flex items-center gap-1 px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider transition-all ${
                  gridColumns === 3
                    ? 'bg-white text-black font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Triple Column Layout"
              >
                <LayoutGrid className="w-3 h-3" />
                <span>3 COL</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};


