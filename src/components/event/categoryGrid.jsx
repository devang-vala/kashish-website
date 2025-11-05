'use client';

import React from 'react';

function CategoryGrid({ categories, activeCategory, onCategoryChange }) {
  return (
    <>
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
      `}</style>

      <div 
        className="relative flex flex-wrap items-center justify-center gap-0 overflow-hidden max-w-4xl mx-auto"
        style={{
          background: 'linear-gradient(90deg, rgba(40,16,56,0.88) 0%, rgba(48,24,72,0.88) 50%, rgba(64,20,88,0.88) 100%)',
          borderTop: '1px solid rgba(255,102,204,0.95)',
          borderBottom: '1px solid rgba(255,102,204,0.95)',
          clipPath: 'polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%, 0 15px)',
        }}
      >
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255, 102, 204, 0.14), transparent)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 3s ease-in-out infinite',
          }}
        />
        
        {categories.map((category, idx) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`
              relative inline-flex items-center px-6 md:px-8 py-3 md:py-4 
              text-sm md:text-base tracking-wide uppercase whitespace-nowrap
              transition-all duration-300 ease-out
              ${idx < categories.length - 1 ? 'border-r border-white/20' : ''}
              ${activeCategory === category 
                ? 'bg-[#FF66CC] text-black' 
                : 'text-white hover:bg-[#FF66CC] hover:text-black'
              }
              hover:scale-105
            `}
            style={{ fontFamily: 'var(--font-myfont)' }}
          >
            {category}
          </button>
        ))}
      </div>
    </>
  );
}

export default CategoryGrid;