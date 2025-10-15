'use client';

import { useState, useEffect } from 'react';

const EventTagline = ({ 
  texts = [
    "🎉 Freshers Party",
    "🎭 Cultural Night", 
    "💻 Tech Fest",
    "🕺 Dance Battle"
  ],
  autoRotate = true,
  rotationInterval = 3000,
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
      }, 400); // Smoother transition timing
      
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [autoRotate, texts.length, rotationInterval]);

  const currentText = texts[currentIndex] || texts[0];

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={style}>
      {/* Static button design container */}
      <div className="relative">
        {/* Background glow effect */}
        <div 
          className="absolute inset-0 blur-sm"
          style={{
            background: 'linear-gradient(45deg, rgba(255, 215, 0, 0.3), rgba(154, 205, 50, 0.3))',
            borderRadius: '8px',
            transform: 'scale(1.1)',
          }}
        />
        
        {/* Static button container */}
        <div 
          className="relative z-10 px-8 py-4"
          style={{
            background: 'linear-gradient(90deg, rgba(95,96,38,0.95) 0%, rgba(48,39,24,0.95) 50%, rgba(86,78,34,0.95) 100%)',
            border: '1px solid rgba(255,216,0,0.6)',
            clipPath: 'polygon(20px 0, 100% 0, calc(100% - 20px) 100%, 0 100%, 0 20px)',
            backdropFilter: 'blur(5px)',
            minWidth: '400px',
            textAlign: 'center'
          }}
        >
          {/* Animated text content */}
          <span 
            className={`font-bold tracking-wider transition-all duration-800 ease-in-out ${
              isAnimating ? 'opacity-0 transform scale-90' : 'opacity-100 transform scale-100'
            }`}
            style={{
              color: '#ffffff',
              textShadow: '2px 2px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000',
              fontFamily: 'var(--font-myfont)',
              letterSpacing: '0.05em',
              fontSize: '2.25rem',
              lineHeight: '1.2',
              display: 'block'
            }}
          >
            {currentText}
          </span>
        </div>

        {/* Accent highlight */}
        <span 
          className="absolute z-20 font-bold"
          style={{
            color: '#FFD700',
            textShadow: '2px 2px 0px #9ACD32, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000',
            fontFamily: '"Brush Script MT", "Brush Script Std", cursive',
            fontStyle: 'italic',
            letterSpacing: '0.1em',
            fontSize: '1.2rem',
            lineHeight: '1',
            right: '-10px',
            bottom: '-5px',
            transform: 'skewX(-5deg)',
            opacity: 0.9,
          }}
        >
          2K25
        </span>

        {/* Corner decorations */}
        <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-yellow-400 opacity-70"></div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-green-400 opacity-70"></div>
      </div>
    </div>
  );
};

export default EventTagline;