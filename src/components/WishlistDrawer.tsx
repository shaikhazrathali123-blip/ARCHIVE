import React from 'react';
import { X, Heart, Trash2, ArrowRight } from 'lucide-react';
import { Poster } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Poster[];
  onRemoveFromWishlist: (poster: Poster) => void;
  onSelectPoster: (poster: Poster) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onSelectPoster
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
      {/* Backdrop */}
      <div className="flex-1" onClick={onClose} />

      {/* Panel */}
      <div className="w-full max-w-md bg-black border-l border-neutral-900 text-white h-full flex flex-col justify-between p-6 shadow-2xl animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-neutral-900">
          <div>
            <h3 className="text-sm tracking-[0.25em] uppercase font-light">SAVED ARCHIVE</h3>
            <span className="text-[10px] font-mono text-neutral-500">
              {wishlist.length} {wishlist.length === 1 ? 'POSTER' : 'POSTERS'} SAVED
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {wishlist.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Heart className="w-8 h-8 text-neutral-700 mx-auto" />
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">NO SAVED POSTERS YET</p>
            </div>
          ) : (
            wishlist.map((poster) => (
              <div
                key={poster.id}
                className="p-3 bg-neutral-950 border border-neutral-900 flex items-center justify-between gap-4 cursor-pointer hover:border-neutral-700 transition-colors"
                onClick={() => {
                  onSelectPoster(poster);
                  onClose();
                }}
              >
                <div className="w-12 h-16 bg-black border border-neutral-800 shrink-0 overflow-hidden p-1 flex items-center justify-center">
                  <img
                    src={poster.imageUrl}
                    alt={poster.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover "
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block">{poster.code}</span>
                  <h4 className="text-xs font-serif uppercase tracking-widest text-white truncate">
                    {poster.title}
                  </h4>
                  <span className="text-[10px] text-neutral-400 font-mono block mt-1">FROM ₹{poster.basePrice}</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFromWishlist(poster);
                  }}
                  className="p-2 text-neutral-500 hover:text-white transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-neutral-900">
          <button
            onClick={onClose}
            className="w-full bg-white text-black py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-neutral-200 transition-colors"
          >
            CONTINUE BROWSING
          </button>
        </div>
      </div>
    </div>
  );
};
