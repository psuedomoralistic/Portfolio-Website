
import React from 'react';
import { Asset } from '../types';

interface PortfolioAssetsProps {
  assets?: Asset[];
}

export const PortfolioAssets: React.FC<PortfolioAssetsProps> = ({ assets }) => {
  if (!assets || assets.length === 0) return null;

  const images = assets.filter(a => a.type === 'image');
  const slides = assets.filter(a => a.type === 'slide');

  return (
    <div className="mt-8 space-y-6">
      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {images.map((img, i) => (
            <div key={i} className="group relative overflow-hidden border border-gray-100 bg-gray-50 aspect-video">
              <img 
                src={img.url} 
                alt={img.label} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                <span className="text-white text-[10px] uppercase tracking-widest font-bold">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {slides.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {slides.map((slide, i) => (
            <a 
              key={i} 
              href={slide.url} 
              className="inline-flex items-center gap-2 px-4 py-2 border border-black hover:bg-black hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
              onClick={(e) => slide.url === '#' && e.preventDefault()}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
              </svg>
              {slide.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
