'use client';

import React, { useState } from 'react';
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

function EventCard({ event, onViewDetails, onRegister }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group cursor-pointer transition-all duration-500 ease-out"
      style={{
        aspectRatio: '2/3',
        transform: isHovered ? 'scale(1.03)' : 'scale(1)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* SVG Outline */}
      <svg
        viewBox="0 0 700 400"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M10 390 
             H690 
             V10 
             H150 
             Q140 10 140 20 
             V40 
             H10 
             Z"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
          className={`transition-all duration-300 ${
            isHovered ? 'stroke-[#FF66CC]' : ''
          }`}
        />
      </svg>

      {/* Inner poster container */}
      <div className="absolute top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm overflow-hidden bg-black">
        <Image 
          src={event.image} 
          alt={event.title} 
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
        
        {/* Event Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          {/* Event Title */}
          <h3 
            className="text-3xl md:text-4xl font-bold text-center mb-2"
            style={{ 
              color: '#ffffff',
              WebkitTextFillColor: '#ffffff',
              textShadow: '2px 2px 8px rgba(0, 0, 0, 0.9)'
            }}
          >
            <MixedFontText text={event.title} />
          </h3>

          {/* Description */}
          <p 
            className="text-sm text-center text-gray-300 mb-4"
          >
            <MixedFontText text={event.description} />
          </p>

          {/* Date if available */}
          {event.date && (
            <p 
              className="text-xs text-center text-gray-400 mb-3"
            >
              <MixedFontText text={event.date} />
            </p>
          )}

          {/* Buttons Container */}
          <div className="flex gap-2 w-full">
            {/* View Details Button */}
            <button
              onClick={() => onViewDetails(event.id)}
              className="relative flex-1 bg-black/70 border-2 border-[#FF66CC]/50 text-[#FF66CC] font-bold py-2 px-4 text-sm uppercase tracking-wider transition-all duration-300 hover:bg-[#FF66CC] hover:text-black hover:border-[#FF66CC] hover:shadow-lg hover:shadow-[#FF66CC]/50 group/btn"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                fontFamily: 'var(--font-myfont), monospace'
              }}
            >
              <span className="relative z-10">Details</span>
            </button>

            {/* Register Button */}
            <button
              onClick={() => onRegister(event.id)}
              className="relative flex-1 bg-[#fcc700] text-black font-bold py-2 px-4 text-sm uppercase tracking-wider transition-all duration-300 hover:bg-[#ffd700] hover:shadow-lg hover:shadow-[#fcc700]/50 group/btn overflow-hidden"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                fontFamily: 'var(--font-myfont), monospace'
              }}
            >
              <span className="relative z-10">Register</span>
              <div className="absolute inset-0 bg-[#ffd700] transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventCard;