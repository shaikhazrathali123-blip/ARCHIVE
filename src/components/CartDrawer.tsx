import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Download, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.totalUnitPrice * item.quantity, 0);
  const discountAmount = (subtotal * appliedDiscount);
  const shippingFee = subtotal > 500 || subtotal === 0 ? 0 : 100;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === 'ZARA10' || code === 'ARCHIVE10') {
      setAppliedDiscount(0.10);
      setPromoError('');
    } else if (code === 'VIP20') {
      setAppliedDiscount(0.20);
      setPromoError('');
    } else {
      setPromoError('INVALID PROMO CODE. TRY "ZARA10"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
      {/* Backdrop */}
      <div className="flex-1" onClick={onClose} />

      {/* Cart Drawer Panel */}
      <div className="w-full max-w-md bg-black border-l border-neutral-900 text-white h-full flex flex-col justify-between p-6 shadow-2xl animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-neutral-900">
          <div>
            <h3 className="text-sm tracking-[0.25em] uppercase font-light">SHOPPING BAG</h3>
            <span className="text-[10px] font-mono text-neutral-500">
              {items.length} {items.length === 1 ? 'ITEM' : 'ITEMS'} SELECTED
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">YOUR BAG IS CURRENTLY EMPTY</p>
              <button
                onClick={onClose}
                className="inline-block bg-white text-black px-4 py-2.5 text-xs uppercase tracking-[0.2em] font-medium"
              >
                EXPLORE ARCHIVE
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-neutral-950 border border-neutral-900 flex gap-4 items-start"
              >
                {/* Poster Thumbnail */}
                <div className="w-16 h-20 bg-black border border-neutral-800 shrink-0 overflow-hidden p-1 flex items-center justify-center">
                  <img
                    src={item.poster.imageUrl1}
                    alt={item.poster.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover "
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-serif uppercase tracking-widest text-white truncate">
                      {item.poster.title}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-neutral-500 hover:text-white transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-[10px] font-mono text-neutral-400 mt-1 space-y-0.5">
                    {item.isDigitalOnly ? (
                      <div className="text-white flex items-center gap-1">
                        <Download className="w-3 h-3 text-neutral-400" />
                        <span>8K DIGITAL MASTER FILE</span>
                      </div>
                    ) : (
                      <>
                        <div>SIZE: {item.size.label} ({item.size.dimensions})</div>
                        <div className="line-clamp-1">FRAME: {item.frame.name}</div>
                      </>
                    )}
                  </div>

                  {/* Quantity & Unit Total */}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-900">
                    <div className="flex items-center border border-neutral-800 bg-black">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-0.5 text-neutral-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 font-mono text-xs text-white">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-0.5 text-neutral-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-mono text-xs text-white font-medium">
                      ₹{item.totalUnitPrice * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout Trigger */}
        {items.length > 0 && (
          <div className="pt-6 border-t border-neutral-900 space-y-4">
            
            {/* Promo Code Entry */}
            <div className="flex items-center gap-2 hidden">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="PROMO CODE (e.g. ZARA10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white uppercase tracking-widest px-3 py-2 placeholder-neutral-600 focus:outline-none focus:border-white"
                />
              </div>
              <button
                onClick={handleApplyPromo}
                className="bg-neutral-900 hover:bg-neutral-800 text-white text-xs uppercase tracking-widest px-3 py-2 border border-neutral-800"
              >
                APPLY
              </button>
            </div>
            {promoError && <p className="text-[10px] text-red-400 font-mono">{promoError}</p>}
            {appliedDiscount > 0 && (
              <p className="text-[10px] text-white font-mono flex items-center gap-1">
                <Tag className="w-3 h-3" />
                <span>{appliedDiscount * 100}% DISCOUNT APPLIED</span>
              </p>
            )}

            {/* Calculations */}
            <div className="space-y-1.5 text-xs font-mono text-neutral-400">
              <div className="flex justify-between">
                <span>SUBTOTAL</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-neutral-300">
                  <span>DISCOUNT</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>SHIPPING</span>
                <span className="text-white">
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </span>
              </div>
               
{shippingFee !== 0 && (
  <div className="text-xs text-white/50 mt-1">
    Enjoy free delivery on orders above ₹500
  </div>
)}
              <div className="flex justify-between pt-2 border-t border-neutral-900 text-sm text-white font-medium">
                <span>ESTIMATED TOTAL</span>
                <span className="text-lg">₹{finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={onProceedToCheckout}
              className="w-full bg-white text-black py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              <span>SEAMLESS CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
