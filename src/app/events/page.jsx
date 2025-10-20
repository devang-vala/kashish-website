'use client';

import React, { useState } from 'react';
import EventCard from '@/components/event/eventCard';
import CategoryGrid from '@/components/event/categoryGrid';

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

// Sample events data - replace with your actual data
const EVENTS_DATA = [
  {
    id: 1,
    title: 'Mr & Miss Kashish',
    image: 'https://res.cloudinary.com/dsh447lvk/image/upload/v1760971015/mr_miss_kashish4_d2nhtn.png',
    category: 'competition',
    description: 'Showcase your talent and personality',
    date: 'Coming Soon'
  },
  // {
  //   id: 2,
  //   title: 'Dancing Night',
  //   image: 'https://res.cloudinary.com/dsh447lvk/image/upload/v1760971012/dancing_nights_odcbmz.png',
  //   category: 'cultural',
  //   description: 'Dance the night away with amazing performances',
  //   date: 'Coming Soon'
  // },
  // Add more events as needed
];

const CATEGORIES = ['all', 'cultural', 'competition'];

function EventsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredEvents = activeCategory === 'all' 
    ? EVENTS_DATA 
    : EVENTS_DATA.filter(event => event.category === activeCategory);

  const handleViewDetails = (eventId) => {
    console.log('View details for event:', eventId);
    // Add navigation logic here
  };

  const handleRegister = (eventId) => {
    console.log('Register for event:', eventId);
    // Add registration logic here
  };

  return (
    <div className="min-h-screen relative w-full overflow-x-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 w-full h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dsh447lvk/image/upload/v1760972067/event-bg_z4g5iu.jpg')",
          zIndex: -1
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-full">
        {/* Page Header */}
        <div className="max-w-7xl mx-auto mb-12">
          <h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-center mb-8"
            style={{ 
              fontFamily: 'var(--font-myfont)',
              color: '#ffffff',
              WebkitTextFillColor: '#ffffff',
              textShadow: '0 0 30px rgba(255, 102, 204, 0.6), 0 0 60px rgba(255, 102, 204, 0.4)'
            }}
          >
            EVENTS
          </h1>

          {/* Category Navigation Grid */}
          <CategoryGrid 
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* Events Grid or Empty State */}
        {filteredEvents.length > 0 ? (
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onViewDetails={handleViewDetails}
                  onRegister={handleRegister}
                />
              ))}
            </div>
          </div>
        ) : (
          // Empty State
          <div className="max-w-4xl mx-auto text-center py-20">
            <div 
              className="relative inline-block p-12 border-2 border-[#FF66CC]/30 rounded-lg backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(26, 10, 46, 0.8) 0%, rgba(15, 5, 21, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)',
              }}
            >
              <div className="mb-6">
                <div className="flex justify-center gap-2 mb-4">
                  <span className="text-6xl">⏳</span>
                </div>
                <h2 
                  className="text-5xl md:text-7xl font-bold mb-4"
                  style={{ 
                    fontFamily: 'var(--font-myfont)',
                    color: '#FF66CC',
                    WebkitTextFillColor: '#FF66CC',
                    textShadow: '0 0 20px rgba(255, 102, 204, 0.5)'
                  }}
                >
                  STAY TUNED
                </h2>
                <p 
                  className="text-2xl text-cyan-400 mb-2"
                  style={{ fontFamily: 'var(--font-myfont)' }}
                >
                  Amazing events coming soon!
                </p>
                <p className="text-gray-400">
                  Check back later for exciting updates
                </p>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#fcc700]"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#FF66CC]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Ambient Glow Effects */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-[#FF66CC]/10 rounded-full blur-3xl pointer-events-none translate-x-[-10%] translate-y-[-10%]"></div>
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-[#fcc700]/10 rounded-full blur-3xl pointer-events-none translate-x-[10%] translate-y-[10%]"></div>
    </div>
  );
}

export default EventsPage;