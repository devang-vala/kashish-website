//src/components/Rotatingdisc.jsx
'use client';

import React, { useState, useRef } from 'react';

const RotatingDisc = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleTogglePlay = () => {
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play();
  };

  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8">
      {/* Rotating Disc */}
      <div
        className={`relative ${isPlaying ? 'animate-spin' : ''} 
        w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] xl:w-[32rem] xl:h-[32rem]`}
        style={{ animationDuration: '8s' }}
      >
        <video
          ref={videoRef}
          src="/music-video.mp4"
          loop
          muted
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="absolute w-[85%] h-[85%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover shadow-lg"
        />
      </div>

      {/* Music Controls */}
      <div className="relative flex items-center justify-around w-52 h-14 sm:w-64 sm:h-16 md:w-72 md:h-18 rounded-full border border-gray-300 px-3 bg-white/80 backdrop-blur-sm shadow-lg">
        {/* Previous */}
        <button className="text-gray-700 hover:text-black text-xl sm:text-2xl p-2 transition-colors">
          ⏮
        </button>

        {/* Play/Pause */}
        <button
          onClick={handleTogglePlay}
          className="bg-black text-white text-3xl sm:text-4xl w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
        >
          {isPlaying ? '❚❚' : '►'}
        </button>

        {/* Next */}
        <button className="text-gray-700 hover:text-black text-xl sm:text-2xl p-2 transition-colors">
          ⏭
        </button>
      </div>
    </div>
  );
};

export default RotatingDisc;
