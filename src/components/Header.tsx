import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory: string;
  onSelectCategory: (category: any) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-md border-b border-neutral-900 text-white font-sans transition-all">
      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
     

        {/* Center: Brand Logo */}
        <div className="text-center cursor-pointer select-none" onClick={() => onSelectCategory('All')}>
          <h1 className="text-base sm:text-lg font-light tracking-[0.4em] uppercase font-serif text-white">
            ARCHIVE
          </h1>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search Toggle */}
          <div className="relative">
            {isSearchOpen ? (
              <div className="flex items-center bg-neutral-900 border border-neutral-800 px-2.5 py-1 w-36 sm:w-52">
                <input
                  type="text"
                  placeholder="SEARCH..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none w-full tracking-wider"
                  autoFocus
                />
                <button 
                  onClick={() => { setIsSearchOpen(false); onSearchChange(''); }}
                  className="text-neutral-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-1.5 text-neutral-300 hover:text-white transition-colors"
                title="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={onOpenWishlist}
            className="p-1.5 text-neutral-300 hover:text-white transition-colors relative"
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 bg-white text-black text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 bg-white text-black px-3 py-1.5 text-xs uppercase tracking-[0.18em] font-bold hover:bg-neutral-200 transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">BAG</span>
            <span className="text-[10px] font-bold bg-black text-white px-1.5 py-0.5">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

