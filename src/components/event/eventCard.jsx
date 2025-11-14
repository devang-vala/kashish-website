'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import MixedFontText from '../ui/MixedFontText';


// Format date helper
const formatDate = (dateString) => {
  if (!dateString) return 'TBA';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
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
          src={event.eventThumbnail} 
          alt={event.eventName} 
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
            className="text-4xl md:text-5xl font-bold text-center mb-3"
            style={{ 
              color: '#ffffff',
              WebkitTextFillColor: '#ffffff',
              textShadow: '2px 2px 8px rgba(0, 0, 0, 0.9)'
            }}
          >
            <MixedFontText text={event.eventName} />
          </h3>

          {/* Event Date and Deadline */}
          <div className="space-y-1 mb-4">
            <div className="flex items-center justify-center gap-2 text-base">
              <span className="text-[#FF66CC] ">📅</span>
              <span className="text-gray-300">
                <MixedFontText text={`EVENT: ${formatDate(event.eventDate)}`} />
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-base">
              <span className="text-[#FF66CC]">⏰</span>
              <span className="text-gray-300">
                <MixedFontText text={`DEADLINE: ${formatDate(event.deadline)}`} />
              </span>
            </div>
          </div>

          {/* Buttons Container */}
          <div className="flex gap-2 w-full">
            {/* View Details Button */}
            <button
              onClick={() => onViewDetails(event.eventId || event.id)}
              className="relative flex-1 bg-black/70 border-2 border-[#FF66CC]/50 text-[#FF66CC] font-bold py-2 px-4 text-base uppercase tracking-wider transition-all duration-300 hover:bg-[#FF66CC] hover:text-black hover:border-[#FF66CC] hover:shadow-lg hover:shadow-[#FF66CC]/50 group/btn"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                fontFamily: 'var(--font-myfont), monospace'
              }}
            >
              <span className="relative z-10">Details</span>
            </button>

            {/* Register Button */}
            <button
              onClick={() => onRegister(event.eventId || event.id)}
              className="relative flex-1 bg-[#C084FC] text-black font-bold py-2 px-4 text-base uppercase tracking-wider transition-all duration-300 hover:bg-[#C084FC] hover:shadow-lg hover:shadow-[#C084FC]/50 group/btn overflow-hidden"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                fontFamily: 'var(--font-myfont), monospace'
              }}
            >
              <span className="relative z-10">Register</span>
              <div className="absolute inset-0 bg-[#C084FC] transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
