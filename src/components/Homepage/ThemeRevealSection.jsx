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
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden py-8 md:py-12 lg:py-16 px-4"
      style={{
        backgroundImage: "url('https://res.cloudinary.com/dsh447lvk/image/upload/v1760971567/coachella-theme-reveal_acroan.jpg')",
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
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 md:gap-8 lg:gap-10 w-full max-w-7xl mx-auto">
        
        {/* Main Title */}
        <div className="text-center w-full px-4">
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
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 w-full items-center lg:items-start">
          
          {/* Text Content - Left on Desktop, Top on Mobile */}
          <div className="w-full lg:w-1/2 px-4 md:px-6 lg:px-8 order-2 lg:order-1">
            <div className="backdrop-blur-sm bg-black/40 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-4 sm:p-6 md:p-8 rounded-2xl relative">
              {/* Decorative corners */}
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
              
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
          </div>

          {/* Image/Visual Content - Right on Desktop, Top on Mobile */}
          <div className="w-full lg:w-1/2 px-4 md:px-6 lg:px-8 flex justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[450px] xl:max-w-[500px]">
              {/* Main Image Container with Profile-like styling */}
              <div 
                className="relative w-full aspect-square rounded-2xl overflow-hidden group"
                style={{
                  background: 'rgba(0, 0, 0, 0.6)',
                  backdropFilter: 'blur(10px)',
                  border: '4px solid rgba(6, 182, 212, 0.5)',
                  boxShadow: '0 0 30px rgba(6, 182, 212, 0.3), 0 8px 32px rgba(0, 0, 0, 0.4)'
                }}
              >
                <Image
                  src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760966706/coachella1_mdvxyo.png"
                  alt="Coachella Festival"
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 340px, (max-width: 1024px) 400px, (max-width: 1280px) 450px, 500px"
                  style={{ objectFit: 'cover' }}
                  className="transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                
                {/* Decorative corners on image */}
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400 z-10"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400 z-10"></div>
                
                {/* Decorative dots */}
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