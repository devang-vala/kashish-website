'use client';

import React from 'react';
import Image from 'next/image';

// Component to render text with mixed fonts
const MixedFontText = ({ text, className = "", style = {} }) => {
  if (!text) return null;
  
  const segments = [];
  let currentSegment = { text: '', isLetters: /[a-zA-Z]/.test(text[0]) };
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const isLetter = /[a-zA-Z]/.test(char);
    
    if (isLetter === currentSegment.isLetters) {
      currentSegment.text += char;
    } else {
      segments.push(currentSegment);
      currentSegment = { text: char, isLetters: isLetter };
    }
  }
  segments.push(currentSegment);
  
  return (
    <span className={className} style={style}>
      {segments.map((segment, idx) => (
        <span
          key={idx}
          style={{
            fontFamily: segment.isLetters 
              ? 'var(--font-myfont), monospace' 
              : '"Inter", system-ui, sans-serif'
          }}
        >
          {segment.text}
        </span>
      ))}
    </span>
  );
};

function ThemeRevealSection() {
  return (
    <div 
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden py-4 md:py-8"
      style={{
        backgroundImage: "url('/home/coachella-theme-reveal.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Reduced Blur Overlay */}
      <div 
        className="absolute inset-0 backdrop-blur-[3px]"
        style={{
          background: 'rgba(0, 0, 0, 0.3)'
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 px-3 md:px-6 py-3 md:py-6 w-full h-full">
        
        {/* Main Title */}
        <div className="text-center flex-shrink-0">
          <h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white"
            style={{ 
              fontFamily: 'var(--font-myfont)',
              textShadow: '0 4px 30px rgba(0, 0, 0, 0.8)',
              letterSpacing: '0.05em'
            }}
          >
            THEME : COACHELLA
          </h1>
        </div>

        {/* Content Section - Responsive Layout */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 max-w-6xl mx-auto items-center w-full px-3 flex-1">
          
          {/* Text Content - Left on Desktop, Top on Mobile */}
          <div className="w-full lg:w-1/2 px-3 md:px-6 lg:px-8">
            <MixedFontText 
              text="Coachella (officially called the Coachella Valley Music and Arts Festival) is one of the world's most famous annual music and arts festivals, held in Indio, California. It features performances from global artists across various genres—pop, rock, indie, hip-hop, and electronic—alongside large-scale art installations, fashion showcases, and immersive visual experiences. Coachella represents a vibrant blend of music, creativity, and culture, known for its bohemian aesthetic and youthful energy."
              className="text-white text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-justify"
              style={{ 
                fontStyle: 'italic',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
                letterSpacing: '0.02em'
              }}
            />
          </div>

          {/* Image/Visual Content - Right on Desktop, Bottom on Mobile */}
          <div className="w-full lg:w-1/2 px-3 md:px-6 lg:px-8 flex justify-center flex-shrink-0">
            <div 
              className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[420px] aspect-square rounded-2xl overflow-hidden group"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
              }}
            >
              <Image
                src="/coachella1.png"
                alt="Coachella Festival"
                fill
                style={{ objectFit: 'cover' }}
                className="transition-transform duration-500 ease-in-out group-hover:scale-110"
              />              
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 flex gap-2 z-10">
                {[1, 2, 3].map((i) => (
                  <div 
                    key={i}
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: `rgba(255, ${100 + i * 30}, ${150 + i * 20}, 0.6)`,
                      animation: `pulse ${2 + i * 0.5}s ease-in-out infinite`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Tagline */}
        <div className="text-center mt-2 md:mt-4 px-3 md:px-6 flex-shrink-0">
          <p 
            className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold text-white"
            style={{
              fontFamily: 'var(--font-myfont)',
              letterSpacing: '0.15em',
              textShadow: '0 2px 15px rgba(0, 0, 0, 0.8)'
            }}
          >
            GET READY FOR THE ULTIMATE FESTIVAL EXPERIENCE
          </p>
        </div>

      </div>

      {/* Animated Glow Effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 107, 201, 0.1) 0%, transparent 70%)',
          animation: 'pulse 4s ease-in-out infinite'
        }}
      />

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </div>
  );
}

export default ThemeRevealSection;