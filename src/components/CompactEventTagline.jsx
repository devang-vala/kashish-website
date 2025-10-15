'use client';

import { useState, useEffect } from 'react';

const CompactEventTagline = ({ 
  texts = [
    "Freshers Party",
    "Cultural Night", 
    "Tech Fest",
    "Dance Battle",
    "Music Concert"
  ],
  autoRotate = true,
  rotationInterval = 2500,
  className = "",
  style = {}
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!autoRotate || texts.length <= 1) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      
      setTimeout(() => {
        setCurrentIndex((prevIndex) => 
          (prevIndex + 1) % texts.length
        );
        setIsAnimating(false);
      }, 250);
      
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [autoRotate, texts.length, rotationInterval]);

  const currentText = texts[currentIndex] || texts[0];

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={style}>
      <div 
        className={`relative transition-all duration-500 ease-in-out ${
          isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
        }`}
      >
        {/* Compact text container */}
        <div className="relative flex items-center justify-center">
          {/* Main text */}
          <span 
            className="relative z-10 font-semibold tracking-wide px-3 py-1"
            style={{
              color: '#ffffff',
              textShadow: '1px 1px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000',
              fontFamily: 'var(--font-myfont)',
              letterSpacing: '0.03em',
              fontSize: '1rem',
              lineHeight: '1.2',
              background: 'linear-gradient(90deg, rgba(95,96,38,0.9) 0%, rgba(48,39,24,0.9) 50%, rgba(86,78,34,0.9) 100%)',
              border: '1px solid rgba(255,216,0,0.5)',
              clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%, 0 8px)',
              backdropFilter: 'blur(3px)',
            }}
          >
            {currentText}
          </span>

          {/* Small accent */}
          <span 
            className="absolute z-20 font-bold"
            style={{
              color: '#FFD700',
              textShadow: '1px 1px 0px #9ACD32',
              fontFamily: '"Brush Script MT", "Brush Script Std", cursive',
              fontStyle: 'italic',
              fontSize: '0.7rem',
              right: '-6px',
              bottom: '-2px',
              transform: 'skewX(-5deg)',
              opacity: 0.8,
            }}
          >
            '25
          </span>
        </div>
      </div>
    </div>
  );
};

export default CompactEventTagline;