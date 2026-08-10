import React, { useState, useMemo } from 'react';
import { Poster, FilterState, CartItem, PosterSize, FrameOption, PaperFinish, PosterCategory } from './types';
import { POSTERS, POSTER_SIZES, FRAME_OPTIONS, PAPER_FINISHES } from './data/posters';

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { PosterCard } from './components/PosterCard';
import { PosterDetailPage } from './components/PosterDetailPage';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { RoomPreviewModal } from './components/RoomPreviewModal';
import { SpecificationsModal } from './components/SpecificationsModal';
import { Footer } from './components/Footer';

export default function App() {
  // State: Filters
  const [filterState, setFilterState] = useState<FilterState>({
    category: 'All',
    aspectRatio: 'All',
    maxPrice: 60,
    searchQuery: '',
    sortBy: 'featured',
    onlyLimited: false
  });

  // State: Grid Columns (Mobile-first default: 1 column on small screens, or user toggle)
  const [gridColumns, setGridColumns] = useState<1 | 2 | 3>(2);

  // State: Cart & Wishlist
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Poster[]>([]);

  // State: Modals & Drawers
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [roomPreviewPoster, setRoomPreviewPoster] = useState<Poster | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Filter handlers
  const handleFilterChange = (updates: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...updates }));
  };

  const handleResetFilters = () => {
    setFilterState({
      category: 'All',
      aspectRatio: 'All',
      maxPrice: 60,
      searchQuery: '',
      sortBy: 'featured',
      onlyLimited: false
    });
  };

  // Filtered & Sorted Poster Catalog
  const filteredPosters = useMemo(() => {
    return POSTERS.filter(poster => {
      
      // Category match
      if (filterState.category !== 'All' && poster.category !== filterState.category) {
        return false;
      }
      // Aspect Ratio match
      if (filterState.aspectRatio !== 'All' && poster.aspectRatio !== filterState.aspectRatio) {
        return false;
      }
      // Price match
      if (poster.basePrice > filterState.maxPrice) {
        return false;
      }
      // Limited edition match
      if (filterState.onlyLimited && !poster.isLimited) {
        return false;
      }
      // Search query
      if (filterState.searchQuery.trim()) {
        const q = filterState.searchQuery.toLowerCase();
        const matchTitle = poster.title.toLowerCase().includes(q);
        const matchCode = poster.code.toLowerCase().includes(q);
        const matchArtist = poster.artist.toLowerCase().includes(q);
        const matchCategory = poster.category.toLowerCase().includes(q);
        if (!matchTitle && !matchCode && !matchArtist && !matchCategory) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (filterState.sortBy === 'price-asc') return a.basePrice - b.basePrice;
      if (filterState.sortBy === 'price-desc') return b.basePrice - a.basePrice;
      if (filterState.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0; // Default curated featured
    });
  }, [filterState]);

  // Wishlist Handlers
  const handleToggleWishlist = (poster: Poster) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === poster.id);
      if (exists) {
        return prev.filter(item => item.id !== poster.id);
      } else {
        return [...prev, poster];
      }
    });
  };

  // Cart Handlers
  const handleAddToCart = (
    poster: Poster,
    size: PosterSize,
    frame: FrameOption,
    paper: PaperFinish,
    isDigitalOnly: boolean,
    quantity: number = 1
  ) => {
    const unitPrice = isDigitalOnly
      ? 25
      : poster.basePrice + size.priceDelta + frame.price + paper.price;

    const cartItemId = `${poster.id}-${size.id}-${frame.id}-${paper.id}-${isDigitalOnly ? 'digital' : 'physical'}`;

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            poster,
            size,
            frame,
            paper,
            isDigitalOnly,
            quantity: quantity,
            totalUnitPrice: unitPrice
          }
        ];
      }
    });

    setIsCartOpen(true);
  };

  const handleQuickAdd = (poster: Poster) => {
    handleAddToCart(poster, POSTER_SIZES[1], FRAME_OPTIONS[1], PAPER_FINISHES[0], false);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCompleteOrder = () => {
    setCart([]);
  };

  // Dynamic Grid Columns (1 = Single column, 2 = Double column mobile & desktop, 3 = Double mobile / Triple desktop)
  const gridClass = 
    gridColumns === 1 ? 'grid-cols-1' :
    gridColumns === 2 ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-3';

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black antialiased">
      
      {/* Header */}
      <Header
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={filterState.searchQuery}
        onSearchChange={(q) => {
          handleFilterChange({ searchQuery: q });
          setSelectedPoster(null);
        }}
        activeCategory={filterState.category}
        onSelectCategory={(cat) => {
          handleFilterChange({ category: cat });
          setSelectedPoster(null);
        }}
      />

      {/* Main Page View Switcher */}
      {selectedPoster ? (
        <PosterDetailPage
          poster={selectedPoster}
          allPosters={POSTERS}
          onBack={() => setSelectedPoster(null)}
          onAddToCart={handleAddToCart}
          onOpenRoomPreview={(p) => setRoomPreviewPoster(p)}
          onSelectPoster={(p) => setSelectedPoster(p)}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={wishlist.some(item => item.id === selectedPoster.id)}
        />
      ) : (
        <>
          {/* Hero Header */}
          <Hero
            totalCount={filteredPosters.length}
            activeCategory={filterState.category}
            onSelectCategory={(cat) => handleFilterChange({ category: cat })}
            gridColumns={gridColumns}
            setGridColumns={setGridColumns}
          />

          {/* Main Poster Grid Section */}
          <main className="max-w-7xl mx-auto px-1 sm:px-4 py-8">
            
            {/* Active Filter Indicators */}
            {(filterState.category !== 'All' || filterState.aspectRatio !== 'All' || filterState.searchQuery || filterState.onlyLimited) && (
              <div className="flex flex-wrap items-center gap-2 mb-6 text-xs uppercase tracking-wider font-mono">
                <span className="text-neutral-500">ACTIVE FILTERS:</span>
                {filterState.category !== 'All' && (
                  <span className="bg-neutral-900 border border-neutral-800 text-white px-2.5 py-1 flex items-center gap-1">
                    CAT: {filterState.category}
                  </span>
                )}
                {filterState.aspectRatio !== 'All' && (
                  <span className="bg-neutral-900 border border-neutral-800 text-white px-2.5 py-1 flex items-center gap-1">
                    RATIO: {filterState.aspectRatio}
                  </span>
                )}
                {filterState.onlyLimited && (
                  <span className="bg-neutral-900 border border-neutral-800 text-white px-2.5 py-1">
                    LIMITED EDITIONS
                  </span>
                )}
                {filterState.searchQuery && (
                  <span className="bg-neutral-900 border border-neutral-800 text-white px-2.5 py-1">
                    QUERY: "{filterState.searchQuery}"
                  </span>
                )}
                <button
                  onClick={handleResetFilters}
                  className="text-neutral-400 hover:text-white underline underline-offset-2 ml-2"
                >
                  CLEAR ALL
                </button>
              </div>
            )}

            {/* Poster Catalog Grid */}
            {filteredPosters.length === 0 ? (
              <div className="text-center py-24 space-y-4 border border-neutral-900 bg-neutral-950">
                <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
                  NO POSTERS FOUND MATCHING YOUR FILTERS
                </p>
                <button
                  onClick={handleResetFilters}
                  className="inline-block bg-white text-black px-6 py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-neutral-200 transition-colors"
                >
                  RESET ALL FILTERS
                </button>
              </div>
            ) : (
              <div className={`grid ${gridClass} gap-2 sm:gap-3`}>
                {filteredPosters.map((poster) => (
                  <PosterCard
                    key={poster.id}
                    poster={poster}
                    isWishlisted={wishlist.some(item => item.id === poster.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onSelectPoster={(p) => setSelectedPoster(p)}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {/* Footer */}
      <Footer />

      {/* MODALS & DRAWERS */}

      {/* Shopping Bag Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onSelectPoster={(p) => setSelectedPoster(p)}
      />

      {/* Filter Drawer */}
      <FilterBar
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filterState={filterState}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        totalResults={filteredPosters.length}
      />

      {/* Specifications Modal */}
      <SpecificationsModal
        isOpen={isSpecsOpen}
        onClose={() => setIsSpecsOpen(false)}
      />

      {/* Room Environment Preview Modal */}
      <RoomPreviewModal
        poster={roomPreviewPoster}
        onClose={() => setRoomPreviewPoster(null)}
      />

      {/* Seamless Express Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        onCompleteOrder={handleCompleteOrder}
      />

    </div>
  );
}
