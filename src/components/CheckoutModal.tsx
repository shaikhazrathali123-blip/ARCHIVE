import React, { useState } from 'react';
import { X, CheckCircle, Lock, ShieldCheck, Download, Truck, CreditCard, ArrowRight, Copy, Check, Sparkles } from 'lucide-react';
import { CartItem, CheckoutDetails, OrderConfirmation } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onCompleteOrder: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onCompleteOrder
}) => {
  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('details');
  const [copiedKey, setCopiedKey] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.totalUnitPrice * item.quantity, 0);
  const totalAmount = subtotal > 80 ? subtotal : subtotal + 15;

  const [formData, setFormData] = useState<CheckoutDetails>({
    email: 'shaikhazrathali123@gmail.com',
    firstName: 'Hassan',
    lastName: 'Ali',
    address: '742 Evergreen Terrace',
    city: 'Tokyo',
    postalCode: '100-0001',
    country: 'Japan',
    paymentMethod: 'apple-pay',
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '888',
    saveInformation: true,
    includeDigitalMaster: true
  });

  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const handleInputChange = (field: keyof CheckoutDetails, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const newOrder: OrderConfirmation = {
        orderId: `ARCH-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: [...items],
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.country}`,
        totalAmount: totalAmount,
        digitalDownloadKey: `KEY-8K-${Math.random().toString(36).substring(2, 10).toUpperCase()}-RAW`,
        trackingNumber: `DHL-${Math.floor(100000000 + Math.random() * 900000000)}`,
        estimatedDelivery: '3-5 Business Days (DHL Express)'
      };
      setConfirmation(newOrder);
      setIsProcessing(false);
      setStep('confirmation');
      onCompleteOrder();
    }, 1200);
  };

  const handleCopyKey = () => {
    if (confirmation?.digitalDownloadKey) {
      navigator.clipboard.writeText(confirmation.digitalDownloadKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    }
  };

  const handleDownloadSample = () => {
    // Generate a simple high-res canvas image for sample download
    const canvas = document.createElement('canvas');
    canvas.width = 3000;
    canvas.height = 4000;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 3000, 4000);
      
      // Outer minimal border
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 20;
      ctx.strokeRect(100, 100, 2800, 3800);

      // Title text
      ctx.fillStyle = '#ffffff';
      ctx.font = '200 120px serif';
      ctx.textAlign = 'center';
      ctx.fillText('ARCHIVE / B&W — 8K MASTER', 1500, 1800);
      
      ctx.font = '300 60px monospace';
      ctx.fillText(`ORDER VERIFIED: ${confirmation?.orderId || 'ARCH-88219'}`, 1500, 2000);
      ctx.fillText('HIGH DENSITY 300 DPI VECTOR GRAPHIC', 1500, 2100);

      const link = document.createElement('a');
      link.download = `high_res_poster_master_${confirmation?.orderId || 'order'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-black border border-neutral-800 text-white w-full max-w-3xl min-h-screen sm:min-h-0 sm:max-h-[92vh] overflow-y-auto flex flex-col shadow-2xl relative p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-neutral-900">
          <div>
            <span className="text-[10px] tracking-[0.3em] font-mono text-neutral-500 uppercase block">
              ZARA HIGH-RESOLUTION CHECKOUT
            </span>
            <h2 className="text-lg font-serif tracking-[0.2em] uppercase font-light text-white">
              {step === 'confirmation' ? 'ORDER CONFIRMED & MASTER READY' : 'SEAMLESS EXPRESS CHECKOUT'}
            </h2>
          </div>
          {step !== 'confirmation' && (
            <button
              onClick={onClose}
              className="p-1 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Checkout Progress Bar */}
        {step !== 'confirmation' && (
          <div className="flex items-center gap-2 my-6 text-[10px] uppercase tracking-widest font-mono">
            <span className={`px-2 py-1 ${step === 'details' ? 'bg-white text-black' : 'text-neutral-500'}`}>
              1. SHIPPING
            </span>
            <span className="text-neutral-700">/</span>
            <span className={`px-2 py-1 ${step === 'payment' ? 'bg-white text-black' : 'text-neutral-500'}`}>
              2. PAYMENT
            </span>
            <span className="text-neutral-700">/</span>
            <span className="text-neutral-500">3. HIGH-RES MASTER</span>
          </div>
        )}

        {/* STEP 1: SHIPPING DETAILS */}
        {step === 'details' && (
          <div className="space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase block">
                1. CONTACT & DELIVERY ADDRESS
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white px-3 py-2.5 focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">FULL NAME</label>
                  <input
                    type="text"
                    value={`${formData.firstName} ${formData.lastName}`}
                    onChange={(e) => {
                      const parts = e.target.value.split(' ');
                      handleInputChange('firstName', parts[0] || '');
                      handleInputChange('lastName', parts.slice(1).join(' ') || '');
                    }}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white px-3 py-2.5 focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">STREET ADDRESS</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white px-3 py-2.5 focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">CITY</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white px-3 py-2.5 focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">POSTAL CODE</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange('postalCode', e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white px-3 py-2.5 focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">COUNTRY</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white px-3 py-2.5 focus:outline-none focus:border-white"
                  />
                </div>
              </div>
            </div>

            {/* Summary Box */}
            <div className="bg-neutral-950 p-4 border border-neutral-900 text-xs font-mono text-neutral-400 space-y-1">
              <div className="flex justify-between">
                <span>ITEMS IN BAG:</span>
                <span className="text-white">{items.length} ARCHIVAL PIECES</span>
              </div>
              <div className="flex justify-between">
                <span>TOTAL AMOUNT:</span>
                <span className="text-white">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => setStep('payment')}
              className="w-full bg-white text-black py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              <span>CONTINUE TO PAYMENT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: PAYMENT METHOD */}
        {step === 'payment' && (
          <form onSubmit={handleProcessPayment} className="space-y-6">
            <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase block">
              2. SELECT PAYMENT METHOD
            </span>

            {/* Payment Options */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleInputChange('paymentMethod', 'apple-pay')}
                className={`p-3 text-left border transition-all ${
                  formData.paymentMethod === 'apple-pay'
                    ? 'bg-neutral-900 border-white text-white'
                    : 'bg-neutral-950 border-neutral-900 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="text-xs uppercase font-medium tracking-wider"> APPLE PAY / GOOGLE PAY</div>
                <div className="text-[10px] text-neutral-500 mt-1">Instant 1-Touch Checkout</div>
              </button>

              <button
                type="button"
                onClick={() => handleInputChange('paymentMethod', 'card')}
                className={`p-3 text-left border transition-all ${
                  formData.paymentMethod === 'card'
                    ? 'bg-neutral-900 border-white text-white'
                    : 'bg-neutral-950 border-neutral-900 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="text-xs uppercase font-medium tracking-wider">CREDIT / DEBIT CARD</div>
                <div className="text-[10px] text-neutral-500 mt-1">Visa, Mastercard, Amex</div>
              </button>
            </div>

            {/* Card Inputs */}
            {formData.paymentMethod === 'card' && (
              <div className="space-y-3 bg-neutral-950 p-4 border border-neutral-900">
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">CARD NUMBER</label>
                  <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                    className="w-full bg-black border border-neutral-800 text-xs text-white px-3 py-2 font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">EXPIRY</label>
                    <input
                      type="text"
                      value={formData.cardExp}
                      onChange={(e) => handleInputChange('cardExp', e.target.value)}
                      className="w-full bg-black border border-neutral-800 text-xs text-white px-3 py-2 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">CVC / CVV</label>
                    <input
                      type="text"
                      value={formData.cardCvc}
                      onChange={(e) => handleInputChange('cardCvc', e.target.value)}
                      className="w-full bg-black border border-neutral-800 text-xs text-white px-3 py-2 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Total Summary */}
            <div className="pt-4 border-t border-neutral-900 flex justify-between items-center text-xs font-mono">
              <span className="text-neutral-400">TOTAL PAYABLE:</span>
              <span className="text-xl text-white font-medium">${totalAmount.toFixed(2)}</span>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="py-3 px-4 border border-neutral-800 text-xs uppercase tracking-widest text-neutral-400 hover:text-white"
              >
                BACK
              </button>
              <button
                type="submit"
                disabled={isProcessing}
                className="flex-1 bg-white text-black py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span>VERIFYING SECURE PAYMENT...</span>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>AUTHORIZE & PAY ${totalAmount.toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: HIGH-RES ORDER CONFIRMATION */}
        {step === 'confirmation' && confirmation && (
          <div className="space-y-6 py-2">
            
            {/* Success Banner */}
            <div className="bg-neutral-950 p-6 border border-neutral-800 text-center space-y-2">
              <CheckCircle className="w-8 h-8 text-white mx-auto" />
              <h3 className="text-lg font-serif uppercase tracking-[0.2em] text-white">
                ORDER #{confirmation.orderId} COMPLETED
              </h3>
              <p className="text-xs text-neutral-400 font-light max-w-md mx-auto">
                Thank you. Your order has been registered in our archival printing system. A confirmation email has been dispatched.
              </p>
            </div>

            {/* High-Resolution Digital Master Access */}
            <div className="bg-neutral-900 p-5 border border-white/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-white uppercase">
                <Sparkles className="w-4 h-4 text-white animate-pulse" />
                <span>INSTANT 8K HIGH-RESOLUTION DIGITAL MASTER ACCESS</span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed font-light">
                Your 300DPI uncompressed master download key is active. Use this key or button below to fetch high-res vector files for immediate local printing or archiving.
              </p>

              <div className="flex items-center gap-2 bg-black p-3 border border-neutral-800">
                <span className="font-mono text-xs text-white flex-1 select-all">
                  {confirmation.digitalDownloadKey}
                </span>
                <button
                  onClick={handleCopyKey}
                  className="p-1.5 text-neutral-400 hover:text-white transition-colors"
                  title="Copy Key"
                >
                  {copiedKey ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <button
                onClick={handleDownloadSample}
                className="w-full bg-white text-black py-3 text-xs uppercase tracking-[0.2em] font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD 8K HIGH-RES PRINT FILE (PNG)</span>
              </button>
            </div>

            {/* Live Order Tracking Timeline */}
            <div className="border border-neutral-900 p-5 space-y-3">
              <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase block font-mono">
                FULFILLMENT TRACKING ({confirmation.trackingNumber})
              </span>
              <div className="grid grid-cols-4 gap-2 text-[10px] font-mono text-center">
                <div className="p-2 bg-white text-black">
                  <div>1. ORDERED</div>
                  <div className="text-[8px] font-bold">COMPLETED</div>
                </div>
                <div className="p-2 bg-neutral-900 text-white border border-neutral-800">
                  <div>2. PRINTING</div>
                  <div className="text-[8px] text-neutral-400">IN PROGRESS</div>
                </div>
                <div className="p-2 bg-neutral-950 text-neutral-500 border border-neutral-900">
                  <div>3. FRAMING</div>
                  <div className="text-[8px]">PENDING</div>
                </div>
                <div className="p-2 bg-neutral-950 text-neutral-500 border border-neutral-900">
                  <div>4. SHIPPED</div>
                  <div className="text-[8px]">DHL TUBE</div>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-full bg-neutral-900 hover:bg-neutral-800 text-white py-3 text-xs uppercase tracking-[0.2em] border border-neutral-800"
            >
              RETURN TO ARCHIVE
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
