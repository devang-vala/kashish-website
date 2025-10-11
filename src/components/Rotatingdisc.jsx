// src/app/components/Rotatingdisc.jsx
'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';

const RotatingDisc = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleTogglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* This is the main container. Change its width and height to resize everything. */}
      <div 
        className={`relative w-[38rem] h-[38rem] ${isPlaying ? 'animate-spin' : ''}`} // <-- INCREASED SIZE HERE
        style={{ animationDuration: '8s' }}
      >
        {/* Layer 1: The Vinyl Record Image (in the background) */}
        <Image
          src="/overlay-record.png"
          alt="Vinyl record background"
          fill
        />

        {/* Layer 2: The Video (on top) */}
        <video 
          ref={videoRef}
          src="/music-video.mp4"
          loop
          muted
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="absolute w-[65%] h-[65%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
        />
      </div>
      
      {/* The Controls */}
      <div className="flex items-center gap-4">
        <button className="bg-gray-200 hover:bg-gray-300 text-2xl w-12 h-12 rounded-full transition-colors">⏮</button>
        <button 
          onClick={handleTogglePlay}
          className="bg-gray-200 hover:bg-gray-300 text-2xl w-14 h-14 rounded-full transition-colors"
        >
          {isPlaying ? '❚❚' : '►'}
        </button>
        <button className="bg-gray-200 hover:bg-gray-300 text-2xl w-12 h-12 rounded-full transition-colors">⏭</button>
      </div>
    </div>
  );
};

export default RotatingDisc;