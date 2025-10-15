'use client';

import React from 'react';

function ThemeRevealSection() {
  return (
    <div 
      className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/home/coachella-theme-reveal.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Blur Overlay */}
      <div 
        className="absolute inset-0 backdrop-blur-[10px]"
        style={{
          background: 'rgba(0, 0, 0, 0.4)'
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-4 py-8">
        
        {/* Main Title - Clear and Visible */}
        <h1 
          className="font-bold text-center"
          style={{ 
            fontFamily: 'var(--font-myfont)',
            fontSize: 'clamp(4rem, 10vw, 12rem)',
            color: '#ffffff',
            WebkitTextFillColor: '#ffffff',
            textFillColor: '#ffffff',
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.8)',
            letterSpacing: '0.05em'
          }}
        >
          THIS YEAR'S THEME
        </h1>

        {/* Blurred Content Box */}
        <div className="flex flex-col items-center gap-4 max-w-3xl w-full">
          
          {/* Blurred Title */}
          <div 
            className="relative px-6 py-3 rounded-lg overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <h2 
              className="text-3xl md:text-5xl font-bold text-center whitespace-nowrap"
              style={{
                filter: 'blur(8px)',
                color: '#ffffff',
                textShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
                userSelect: 'none'
              }}
            >
              ████████████
            </h2>
          </div>

          {/* Blurred Description Content */}
          <div 
            className="relative px-6 py-4 rounded-lg w-full overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <div 
              className="space-y-2 overflow-hidden"
              style={{
                filter: 'blur(6px)',
                userSelect: 'none'
              }}
            >
              <p className="text-base md:text-xl text-white/80 text-center truncate">
                ███████████████████████████
              </p>
              <p className="text-base md:text-xl text-white/80 text-center truncate">
                ████████████████████████████████
              </p>
              <p className="text-base md:text-xl text-white/80 text-center truncate">
                ██████████████████████
              </p>
            </div>
          </div>

          {/* Decorative Lock Icon */}
          <div className="mt-2">
            <svg 
              width="40" 
              height="40" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="white" 
              strokeWidth="2"
              strokeLinecap="round" 
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 4px 12px rgba(255, 255, 255, 0.3))'
              }}
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
        </div>

        {/* Coming Soon Text - Outside the box */}
        <p 
          className="mt-6 text-xl md:text-2xl font-semibold text-white"
          style={{
            fontFamily: 'var(--font-myfont)',
            letterSpacing: '0.15em',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)'
          }}
        >
          COMING SOON
        </p>

      </div>

      {/* Animated Particles/Glow Effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(107, 79, 201, 0.1) 0%, transparent 70%)',
          animation: 'pulse 4s ease-in-out infinite'
        }}
      />

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}

export default ThemeRevealSection;