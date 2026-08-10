import React, { useState } from 'react';
import { Heart, Eye, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { Poster } from '../types';

interface PosterCardProps {
  poster: Poster;
  isWishlisted: boolean;
  onToggleWishlist: (poster: Poster) => void;
  onSelectPoster: (poster: Poster) => void;
  onQuickAdd: (poster: Poster) => void;
}

export const PosterCard: React.FC<PosterCardProps> = ({
  poster,
  isWishlisted,
  onToggleWishlist,
  onSelectPoster,
  onQuickAdd
}) => {
  const [showMockup, setShowMockup] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(poster);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  // Fixed 3:4 aspect ratio for uniform card height & width in grid
  const aspectClass = 'aspect-[3/4]';

  return (
    <div 
      onClick={() => onSelectPoster(poster)}
      className="group cursor-pointer bg-black border border-neutral-900/80 hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between w-full overflow-hidden"
    >
      {/* Poster Image Stage */}
      <div className={`relative w-full bg-neutral-950 overflow-hidden ${aspectClass} flex items-center justify-center p-3 sm:p-5`}>
        {/* Subtle Frame Effect Container */}
        <div className="relative w-full h-full shadow-2xl transition-transform duration-500 group-hover:scale-[1.02] flex items-center justify-center">
          <img
            src={showMockup ? poster.mockupUrl : poster.imageUrl}
            alt={poster.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter transition-all duration-500"
            loading="lazy"
          />

          {/* Grain texture overlay for authentic poster look */}
          <div className="absolute inset-0 bg-neutral-950/5 pointer-events-none mix-blend-overlay"></div>
        </div>

        {/* Top Badges */}
        <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between pointer-events-none z-10">
          <div className="flex gap-1">
            {poster.isLimited && (
              <span className="bg-black/80 backdrop-blur-md text-white border border-neutral-800 text-[8px] sm:text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] px-1.5 py-0.5">
                LIMITED
              </span>
            )}
            {poster.isNew && (
              <span className="bg-white text-black text-[8px] sm:text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] px-1.5 py-0.5 font-bold">
                NEW
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(poster);
            }}
            className={`pointer-events-auto p-1.5 sm:p-2 bg-black/70 backdrop-blur-md border border-neutral-800 transition-colors ${
              isWishlisted ? 'text-white border-white' : 'text-neutral-400 hover:text-white'
            }`}
            title="Add to Wishlist"
          >
            <Heart className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Hover Controls: Toggle Room View */}
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 flex items-center justify-between gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMockup(!showMockup);
            }}
            className="text-[9px] sm:text-[10px] uppercase tracking-[0.1em] bg-black/90 border border-neutral-700 text-neutral-300 hover:text-white hover:border-white px-2 py-0.5 sm:px-2.5 sm:py-1 backdrop-blur-md transition-all flex items-center gap-1"
          >
            <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>{showMockup ? 'ART' : 'ROOM'}</span>
          </button>

          <span className="text-[9px] sm:text-[10px] font-mono text-neutral-400 bg-black/80 px-1.5 py-0.5 border border-neutral-800">
            300 DPI
          </span>
        </div>
      </div>

      {/* Card Info Content */}
      <div className="p-3 sm:p-4 border-t border-neutral-900 bg-black flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] tracking-[0.15em] font-mono text-neutral-500 uppercase mb-1">
            <span>{poster.code}</span>
            <span className="truncate max-w-[80px] text-right">{poster.aspectRatio}</span>
          </div>

          <h3 className="text-xs sm:text-sm font-light uppercase tracking-[0.15em] sm:tracking-[0.18em] text-white group-hover:text-neutral-200 transition-colors font-serif leading-tight">
            {poster.title}
          </h3>

          <p className="text-[10px] sm:text-[11px] text-neutral-400 font-light tracking-wider mt-0.5 line-clamp-1">
            {poster.subtitle}
          </p>

          <div className="mt-2 pt-1.5 sm:pt-2 border-t border-neutral-950 flex items-center justify-between text-xs">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-neutral-500">FROM</span>
            <span className="font-mono text-white font-medium text-xs sm:text-sm">${poster.basePrice}</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-3 pt-2.5 border-t border-neutral-900 flex items-center gap-1.5">
          <button
            onClick={() => onSelectPoster(poster)}
            className="flex-1 bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white hover:border-white py-1.5 px-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] transition-all flex items-center justify-center gap-1 group/btn truncate"
          >
            <span className="truncate">FRAME</span>
            <ArrowUpRight className="w-3 h-3 shrink-0 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>

          <button
            onClick={handleQuickAddClick}
            className={`p-1.5 sm:p-2 border text-[10px] sm:text-[11px] uppercase tracking-[0.12em] transition-all shrink-0 ${
              addedAnimation 
                ? 'bg-white text-black border-white' 
                : 'bg-white text-black hover:bg-neutral-200 border-white'
            }`}
            title="Quick Add to Bag"
          >
            {addedAnimation ? <Check className="w-3.5 h-3.5" /> : '+ BAG'}
          </button>
        </div>
      </div>
    </div>
  );
};
