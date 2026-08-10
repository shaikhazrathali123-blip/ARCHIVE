import React from 'react';
import { X, Layers, Sparkles } from 'lucide-react';
import { Poster } from '../types';

interface RoomPreviewModalProps {
  poster: Poster | null;
  onClose: () => void;
}

export const RoomPreviewModal: React.FC<RoomPreviewModalProps> = ({
  poster,
  onClose
}) => {
  if (!poster) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-black border border-neutral-800 text-white w-full max-w-4xl overflow-hidden relative shadow-2xl p-6 sm:p-10 flex flex-col items-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/80 hover:bg-neutral-900 border border-neutral-800 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <span className="text-[10px] tracking-[0.3em] font-mono text-neutral-500 uppercase block mb-1">
            GALLERY INTERIOR SCALE SIMULATOR
          </span>
          <h3 className="text-lg font-serif uppercase tracking-[0.2em] text-white">
            {poster.title} IN ROOM ENVIRONMENT
          </h3>
        </div>

        {/* Gallery Wall Canvas Stage */}
        <div className="relative w-full aspect-video bg-neutral-950 border border-neutral-900 flex items-center justify-center overflow-hidden shadow-2xl">
          
          {/* Wall texture & subtle spotlight effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/60 via-neutral-950 to-black pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          {/* Minimalist Floor Line */}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-neutral-900/40 border-t border-neutral-800/60 pointer-events-none flex items-center justify-center">
            {/* Minimal Bench Silhouette */}
            <div className="w-64 h-3 bg-neutral-800 rounded-none shadow-2xl relative">
              <div className="absolute left-6 -bottom-8 w-1 h-8 bg-neutral-700" />
              <div className="absolute right-6 -bottom-8 w-1 h-8 bg-neutral-700" />
            </div>
          </div>

          {/* Hanging Poster Frame */}
          <div className="relative z-10 max-h-[65%] max-w-[40%] bg-black p-2 border-[6px] border-neutral-900 shadow-2xl ring-1 ring-neutral-800">
            <img
              src={poster.imageUrl}
              alt={poster.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover "
            />
          </div>
        </div>

        <p className="text-[10px] text-neutral-500 font-mono mt-4 uppercase tracking-widest text-center">
          PREVIEWED ON 70×100 CM GALLERY SCALE — ARCHIVAL MATTE COTTON RAG PRINT
        </p>

      </div>
    </div>
  );
};
