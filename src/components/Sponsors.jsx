'use client';

import { useState } from 'react';

const Sponsors = () => {
  const [isPaused, setIsPaused] = useState(false);

  // Sample sponsors data - you can replace with actual sponsor logos
  const sponsors = [
    { id: 1, name: 'TechCorp', logo: '🚀' },
    { id: 2, name: 'InnovateLabs', logo: '💡' },
    { id: 3, name: 'DigitalWave', logo: '🌊' },
    { id: 4, name: 'FutureTech', logo: '⚡' },
    { id: 5, name: 'CloudNine', logo: '☁️' },
    { id: 6, name: 'DataDynamics', logo: '📊' },
    { id: 7, name: 'NextGen', logo: '🔮' },
    { id: 8, name: 'SmartSolutions', logo: '🎯' },
    { id: 9, name: 'TechVision', logo: '👁️' },
    { id: 10, name: 'CodeCraft', logo: '💻' },
  ];

  // Triple sponsors for seamless infinite loop
  const duplicatedSponsors = [...sponsors, ...sponsors, ...sponsors];

  return (
    <section className="relative py-20 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mb-4"
            style={{ fontFamily: 'var(--font-baldonse)' }}
          >
            SPONSORS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mx-auto rounded-full"></div>
        </div>

        {/* Sponsors Loop */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling Container */}
          <div className="overflow-hidden">
            <div
              className={`flex gap-8 ${isPaused ? 'paused' : 'animate-scroll-infinite'}`}
              style={{
                width: 'max-content',
              }}
            >
              {duplicatedSponsors.map((sponsor, index) => (
                <div
                  key={`${sponsor.id}-${index}`}
                  className="flex-shrink-0 group"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  <div className="w-64 h-40 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:bg-white/20 hover:border-purple-400/50 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 cursor-pointer">
                    {/* Logo */}
                    <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                      {sponsor.logo}
                    </div>
                    {/* Name */}
                    <div className="text-white/90 font-semibold text-lg group-hover:text-white transition-colors duration-300">
                      {sponsor.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Supporting Text */}
        <div className="text-center mt-12">
          <p className="text-white/70 text-lg">
            Proudly supported by our amazing sponsors
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
