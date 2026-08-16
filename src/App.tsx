import React, { useState, useMemo ,useEffect} from 'react';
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
    searchQuery: '',
    sortBy: 'featured',
    onlyLimited: false
  });

  // State: Grid Columns (Mobile-first default: 1 column on small screens, or user toggle)
  const [gridColumns, setGridColumns] = useState<1 | 2 | 3>(2);

  // State: Cart & Wishlist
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
      searchQuery: '',
      sortBy: 'featured',
      onlyLimited: false
    });
  };

const filteredPosters = useMemo(() => {
  const posters = POSTERS.filter((poster) => {
    // Category
    if (
      filterState.category !== 'All' &&
      poster.category !== filterState.category
    ) {
      return false;
    }


  

    // Limited Edition
    if (filterState.onlyLimited && !poster.isLimited) {
      return false;
    }

    // Search
    if (filterState.searchQuery.trim()) {
      const q = filterState.searchQuery.toLowerCase();

      const matchTitle = poster.title.toLowerCase().includes(q);
      const matchCategory = poster.category.toLowerCase().includes(q);

      if (!matchTitle  && !matchCategory) {
        return false;
      }
    }

    return true;
  });

  // 🎲 Random posters when "All" category is selected
  if (filterState.category === 'All') {
    const shuffled = [...posters];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  }

  // Normal sorting when a category is selected
  return posters.sort((a, b) => {
    if (filterState.sortBy === 'price-asc') {
      return a.basePrice - b.basePrice;
    }

    if (filterState.sortBy === 'price-desc') {
      return b.basePrice - a.basePrice;
    }

    if (filterState.sortBy === 'newest') {
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    }

    return 0;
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

// Load cart from localStorage
const [cart, setCart] = useState<CartItem[]>(() => {
  try {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
});

// Save cart whenever it changes
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);


// Cart Handler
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

  const cartItemId = `${poster.id}-${size.id}-${frame.id}-${paper.id}-${
    isDigitalOnly ? "digital" : "physical"
  }`;

  setCart(prev => {
    const existingIndex = prev.findIndex(
      item => item.id === cartItemId
    );

    if (existingIndex > -1) {
      return prev.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }

    return [
      ...prev,
      {
        id: cartItemId,
        poster,
        size,
        frame,
        paper,
        isDigitalOnly,
        quantity,
        totalUnitPrice: unitPrice
      }
    ];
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


  const handleProceedToCheckout = () => {
  const savedCart = localStorage.getItem("cart");

  if (!savedCart) {
    alert("Your cart is empty");
    return;
  }

  const cartItems: CartItem[] = JSON.parse(savedCart);

  console.log(cartItems)

  if (cartItems.length === 0) {
    alert("Your cart is empty");
    return;
  }

  let message = `Hi, I would like to place an order:%0A%0A`;

  cartItems.forEach((item, index) => {
    message += `*${index + 1}. ${item.poster.imageUrl1}*%0A`;
    message += `${item.poster.title}%0A`;
    
    message += `Size: ${item.size.label}%0A`;
    message += `Frame: ${item.frame.name}%0A`;
    message += `Paper: ${item.paper.name}%0A`;
    message += `Type: ${item.isDigitalOnly ? "Digital" : "Physical"}%0A`;
    message += `Quantity: ${item.quantity}%0A`;
    message += `Price: ₹${item.totalUnitPrice}%0A`;
    message += `Subtotal: ₹${item.totalUnitPrice * item.quantity}%0A%0A`;
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.totalUnitPrice * item.quantity,
    0
  );

  message += `*Total: ₹${total}*%0A%0A`;
  message += `Please confirm my order.`;

  const phoneNumber = "918520800787"; // replace with your WhatsApp number

  window.open(
    `https://wa.me/${phoneNumber}?text=${message}`,
    "_blank"
  );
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
        onProceedToCheckout={handleProceedToCheckout}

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
