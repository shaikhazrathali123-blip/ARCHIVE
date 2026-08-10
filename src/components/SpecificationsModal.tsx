import React from 'react';
import { X, ShieldCheck, Award, Truck, FileText } from 'lucide-react';

interface SpecificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SpecificationsModal: React.FC<SpecificationsModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-black border border-neutral-800 text-white w-full max-w-2xl overflow-hidden relative shadow-2xl p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-900">
          <div>
            <span className="text-[10px] tracking-[0.3em] font-mono text-neutral-500 uppercase block">
              ZARA QUALITY STANDARDS
            </span>
            <h3 className="text-lg font-serif uppercase tracking-[0.2em] text-white">
              PRINT & PAPER SPECIFICATIONS
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Specs Grid */}
        <div className="space-y-6 text-xs font-light text-neutral-300">
          
          {/* Section 1 */}
          <div className="p-4 bg-neutral-950 border border-neutral-900 space-y-2">
            <div className="flex items-center gap-2 text-white font-medium uppercase tracking-widest text-[11px]">
              <Award className="w-4 h-4 text-white" />
              <span>100% ARCHIVAL COTTON RAG (300 GSM)</span>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Every physical poster is printed on acid-free 300gsm 100% cotton rag paper. Free from optical brighteners, preventing yellowing over decades of gallery display.
            </p>
          </div>

          {/* Section 2 */}
          <div className="p-4 bg-neutral-950 border border-neutral-900 space-y-2">
            <div className="flex items-center gap-2 text-white font-medium uppercase tracking-widest text-[11px]">
              <FileText className="w-4 h-4 text-white" />
              <span>HIGH DENSITY PIGMENT INKS & 300 DPI MASTERS</span>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Utilizing 12-color archival pigment inkjets capable of producing pitch black D-Max density (&gt;2.2 D-Max). Deepest jet blacks with razor-sharp vector line clarity.
            </p>
          </div>

          {/* Section 3 */}
          <div className="p-4 bg-neutral-950 border border-neutral-900 space-y-2">
            <div className="flex items-center gap-2 text-white font-medium uppercase tracking-widest text-[11px]">
              <Truck className="w-4 h-4 text-white" />
              <span>WORLDWIDE ARCHIVAL TUBE SHIPPING</span>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Unframed prints are rolled in silk tissue paper and shipped in 3mm heavy-duty reinforced spiral cardboard tubes. Framed items ship in bespoke wooden crates with corner guards.
            </p>
          </div>

        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="w-full bg-white text-black py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-neutral-200 transition-colors"
        >
          CLOSE SPECIFICATIONS
        </button>

      </div>
    </div>
  );
};
