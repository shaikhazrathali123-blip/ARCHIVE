import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Plus, Minus, Eye, Heart, Check, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Poster, PosterSize, FrameOption, PaperFinish } from '../types';
import { POSTER_SIZES, FRAME_OPTIONS, PAPER_FINISHES } from '../data/posters';

interface PosterDetailPageProps {
  poster: Poster;
  allPosters: Poster[];
  onBack: () => void;
  onAddToCart: (
    poster: Poster,
    size: PosterSize,
    frame: FrameOption,
    paper: PaperFinish,
    isDigitalOnly: boolean,
    quantity?: number
  ) => void;
  onOpenRoomPreview: (poster: Poster) => void;
  onSelectPoster: (poster: Poster) => void;
  onToggleWishlist: (poster: Poster) => void;
  isWishlisted: boolean;
}

export const PosterDetailPage: React.FC<PosterDetailPageProps> = ({
  poster,
  allPosters,
  onBack,
  onAddToCart,
  onOpenRoomPreview,
  onSelectPoster,
  onToggleWishlist,
  isWishlisted
}) => {
  // Always scroll to top when mounting or changing poster
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [poster.id]);

  const [selectedSize, setSelectedSize] = useState<PosterSize>(
    POSTER_SIZES.find(s => s.id === 'a4') || POSTER_SIZES[0]
  );
  const [selectedFrame, setSelectedFrame] = useState<FrameOption>(FRAME_OPTIONS[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  // Multi-image slider sources
  const slides = [
    { id: 0, title: 'ARTWORK PRINT', url: poster.imageUrl, alt: 'Art Print' },
    { id: 1, title: 'INTERIOR DISPLAY', url: poster.mockupUrl, alt: 'Room Mockup' },
    { id: 2, title: 'ARCHIVAL DETAIL', url: poster.imageUrl, alt: 'Texture Detail' }
  ];

  const unitPrice = poster.basePrice + selectedSize.priceDelta + selectedFrame.price;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    onAddToCart(
      poster,
      selectedSize,
      selectedFrame,
      PAPER_FINISHES[0],
      false,
      quantity
    );
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  // Related posters from same or similar category
  const relatedPosters = allPosters
    .filter(p => p.id !== poster.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-in fade-in duration-300">
      
      {/* Top Navigation & Breadcrumbs Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-neutral-400 hover:text-white uppercase transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO CATALOGUE</span>
        </button>

        <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span>CATALOGUE</span>
          <span>/</span>
          <span>{poster.category}</span>
          <span>/</span>
          <span className="text-white truncate max-w-[150px]">{poster.title}</span>
        </div>
      </div>

      {/* Main Product Showcase Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* LEFT COLUMN: Gallery & Multi-Image Slider (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Main Stage Viewport */}
          <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] bg-neutral-950 border border-neutral-900 overflow-hidden flex items-center justify-center p-6 sm:p-10 group">
            
            {/* Framed Artwork Display */}
            <div className={`relative max-h-full transition-all duration-300 flex items-center justify-center ${selectedFrame.borderStyle}`}>
              <img
                src={slides[activeImageIndex].url}
                alt={slides[activeImageIndex].alt}
                referrerPolicy="no-referrer"
                className={`max-h-[55vh] object-contain transition-all duration-500 ${
                  activeImageIndex === 2 ? 'scale-125' : 'scale-100'
                }`}
              />
            </div>

            {/* Slider Nav Buttons */}
            <button
              onClick={() => setActiveImageIndex(prev => prev === 0 ? slides.length - 1 : prev - 1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/80 hover:bg-white hover:text-black border border-neutral-800 transition-all text-white shadow-xl"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveImageIndex(prev => prev === slides.length - 1 ? 0 : prev + 1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/80 hover:bg-white hover:text-black border border-neutral-800 transition-all text-white shadow-xl"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Stage Badge */}
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-2.5 py-1 border border-neutral-800 text-[9px] font-mono tracking-widest text-neutral-300 uppercase">
              {slides[activeImageIndex].title}
            </div>
          </div>

          {/* Thumbnails Strip */}
          <div className="grid grid-cols-3 gap-3">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative aspect-[4/3] bg-neutral-950 border overflow-hidden transition-all text-left p-1 ${
                  activeImageIndex === idx
                    ? 'border-white opacity-100 ring-1 ring-white'
                    : 'border-neutral-900 opacity-50 hover:opacity-80'
                }`}
              >
                <img
                  src={slide.url}
                  alt={slide.title}
                  className="w-full h-full object-cover "
                />
                <span className="absolute bottom-1 left-1 bg-black/90 px-1 py-0.5 text-[8px] font-mono text-neutral-300 uppercase">
                  {slide.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Room Simulator Banner Link */}
      
        </div>

        {/* RIGHT COLUMN: Product Configuration & Purchase (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Header Info */}
          <div className="space-y-2 border-b border-neutral-900 pb-5">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.25em] text-neutral-500 uppercase">
              <span>{poster.category}</span>
              <span>{poster.code}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extralight tracking-[0.2em] uppercase font-serif text-white leading-tight">
              {poster.title}
            </h1>
            <p className="text-xs text-neutral-400 font-light tracking-widest uppercase">
              BY {poster.artist} ({poster.year})
            </p>
          </div>

          {/* Pricing Header */}
          <div className="flex items-baseline justify-between border-b border-neutral-900 pb-4">
            <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">UNIT PRICE</span>
            <div className="text-right">
              <span className="text-3xl font-mono text-white font-semibold">${unitPrice}</span>
              <span className="text-[10px] font-mono text-neutral-500 block">INCL. TAXES</span>
            </div>
          </div>

          {/* 1. SIZE SELECTOR: A5, A4, A3 */}
          <div className="space-y-2.5">
            <div className="flex justify-between text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
              <span>1. SELECT SIZE</span>
              <span className="text-white">{selectedSize.dimensions}</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {POSTER_SIZES.map((size) => {
                const isSelected = selectedSize.id === size.id;
                return (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3.5 px-2 border text-center transition-all ${
                      isSelected
                        ? 'bg-white text-black border-white font-bold shadow-lg'
                        : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-700 hover:text-white'
                    }`}
                  >
                    <div className="text-base font-serif tracking-widest">{size.label}</div>
                    <div className="text-[9px] font-mono opacity-80 mt-0.5">
                      {size.priceDelta === 0 ? 'STANDARD' : `+$${size.priceDelta}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. FRAME OPTION: Without Frame / With Frame */}
          <div className="space-y-2.5 pt-2">
            <div className="flex justify-between text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
              <span>2. FRAME SELECTION</span>
              <span className="text-white">{selectedFrame.name}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FRAME_OPTIONS.map((frame) => {
                const isSelected = selectedFrame.id === frame.id;
                return (
                  <button
                    key={frame.id}
                    onClick={() => setSelectedFrame(frame)}
                    className={`p-3 text-left border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-neutral-900 border-white text-white'
                        : 'bg-neutral-950 border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-4 h-4 border border-neutral-700 shrink-0"
                        style={{ backgroundColor: frame.color }}
                      />
                      <span className="text-xs tracking-wider uppercase font-medium">
                        {frame.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-neutral-400">
                      {frame.price === 0 ? '+$0' : `+$${frame.price}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. QUANTITY & WISHLIST */}
          <div className="space-y-2.5 pt-2 border-t border-neutral-900">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                3. QUANTITY
              </span>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => onToggleWishlist(poster)}
                  className={`p-2.5 border transition-colors ${
                    isWishlisted
                      ? 'border-white text-white bg-neutral-900'
                      : 'border-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                  title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                </button>

                {/* Quantity Stepper */}
                <div className="flex items-center border border-neutral-800 bg-neutral-950">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="p-2.5 text-neutral-400 hover:text-white transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="p-2.5 text-neutral-400 hover:text-white transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* TOTAL & ADD TO BAG CTA */}
          <div className="pt-4 border-t border-neutral-900 space-y-3">
            <div className="flex items-center justify-between font-mono">
              <span className="text-[10px] tracking-widest text-neutral-500 uppercase">TOTAL AMOUNT</span>
              <span className="text-2xl font-bold text-white">${totalPrice}</span>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-white text-black py-4 px-6 text-xs font-bold uppercase tracking-[0.25em] hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 shadow-xl"
            >
              {addedToast ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>ADDED TO BAG!</span>
                </>
              ) : (
                <span>ADD TO BAG — ${totalPrice}</span>
              )}
            </button>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-neutral-900 text-[9px] font-mono text-neutral-500 uppercase text-center">
            <div className="p-2 bg-neutral-950 border border-neutral-900 space-y-1">
              <ShieldCheck className="w-3.5 h-3.5 mx-auto text-neutral-400" />
              <span>300 GSM ARCHIVAL</span>
            </div>
            <div className="p-2 bg-neutral-950 border border-neutral-900 space-y-1">
              <Truck className="w-3.5 h-3.5 mx-auto text-neutral-400" />
              <span>EXPRESS SHIPPING</span>
            </div>
            <div className="p-2 bg-neutral-950 border border-neutral-900 space-y-1">
              <RefreshCw className="w-3.5 h-3.5 mx-auto text-neutral-400" />
              <span>EASY RETURNS</span>
            </div>
          </div>

        </div>
      </div>

      {/* Related Posters Section */}
      {relatedPosters.length > 0 && (
        <div className="pt-12 border-t border-neutral-900 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-serif uppercase tracking-[0.25em] text-white">
              MORE FROM THE ARCHIVE
            </h3>
            <button
              onClick={onBack}
              className="text-[10px] font-mono tracking-widest text-neutral-500 hover:text-white uppercase"
            >
              VIEW ALL ({allPosters.length}) →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {relatedPosters.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectPoster(rel)}
                className="group cursor-pointer bg-neutral-950 border border-neutral-900 hover:border-neutral-700 p-3 space-y-2 transition-all"
              >
                <div className="aspect-[3/4] bg-black overflow-hidden relative">
                  <img
                    src={rel.imageUrl}
                    alt={rel.title}
                    className="w-full h-full object-cover  opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-serif uppercase tracking-wider text-white truncate">
                    {rel.title}
                  </p>
                  <p className="text-[10px] font-mono text-neutral-500">
                    ${rel.basePrice}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
