'use client';

import React from 'react';

// --- Icon Components (Replacing react-icons/fi) ---
const FiMapPin = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);
const FiClock = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);

const DEFAULT_IMG_SRC = "/placeholder-img.jpg";

// The EventCard is now simpler. It only displays the event info
// and calls the 'onRegisterClick' function when the button is clicked.
export default function EventCard({ event, onRegisterClick }) {
  const Icon = event.icon;

  return (
    <div className="relative w-full h-full group cursor-pointer" onClick={onRegisterClick}>
      {/* SVG Outline */}
      <svg
        viewBox="0 0 700 400"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M10 390 H690 V10 H150 Q140 10 140 20 V40 H10 Z"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
          className="transition-all duration-300 group-hover:stroke-[#b8a6ff]"
        />
      </svg>

      {/* CHANGED: Inner Content Box is now transparent */}
      <div className="absolute top-[12%] left-[3%] right-[3%] bottom-[5%] bg-black/50 backdrop-blur-md rounded-sm group-hover:bg-black/60 transition-all duration-300 p-4 flex flex-col overflow-y-auto">
        
        {/* Image Section */}
        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4 border border-white/10 flex-shrink-0">
          <img
            src={event.image || DEFAULT_IMG_SRC}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => { e.currentTarget.src = DEFAULT_IMG_SRC; }}
          />
        </div>

        {/* Details Section - Text is now white */}
        <div className="flex flex-col flex-grow text-left">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase font-bold text-pink-400 border border-pink-400 px-3 py-1 rounded-full bg-pink-400/10">
              {event.category}
            </span>
            {Icon && <Icon className="w-8 h-8 text-pink-400 flex-shrink-0" />}
          </div>

          <h3 className="text-2xl font-extrabold tracking-tight text-white mb-2">
            {event.title}
          </h3>

          <p className="text-white/70 text-sm mb-4">
            {event.brief}
          </p>

          <div className="flex-grow"></div>

          <div className="space-y-1 text-sm text-white/80 mb-4 mt-auto">
            <div className="flex items-center">
              <FiClock className="w-4 h-4 mr-2 text-yellow-400" />
              <span>{event.date} at {event.time}</span>
            </div>
            <div className="flex items-center">
              <FiMapPin className="w-4 h-4 mr-2 text-yellow-400" />
              <span>{event.venue} ({event.day})</span>
            </div>
          </div>

          <button
            onClick={onRegisterClick}
            className="w-full text-center text-sm font-bold px-6 py-3 rounded-lg transition-all duration-300 text-white hover:scale-105 hover:brightness-110"
            style={{ background: 'linear-gradient(to right, #a855f7, #ec4899)' }}
          >
            View Details & Register
          </button>
        </div>
      </div>
    </div>
  );
}

