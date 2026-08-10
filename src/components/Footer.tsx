import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t border-neutral-900 py-8 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-widest gap-4">
        <div className="flex items-center gap-2">
          <span className="text-white font-serif tracking-[0.2em]">POSTERIZE</span>
          <span>/</span>
          <span>BLACK & WHITE POSTERS</span>
        </div>
        <div>
          <span>© 2026 POSTERIZE ARCHIVE. ALL RIGHTS RESERVED.</span>
        </div>
      </div>
    </footer>
  );
};

