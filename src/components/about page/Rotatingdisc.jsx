'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

const RotatingDisc = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const discRef = useRef(null);
  const rotationRef = useRef(0);
  const reqRef = useRef(null);
  const lastTimeRef = useRef(null);
  const videoRef = useRef(null);

  const videos = ['/coachellavid1.mp4', '/coachellavid2.mp4'];

  // Rotation logic
  const rotate = (time) => {
    if (!lastTimeRef.current) lastTimeRef.current = time;
    const delta = time - lastTimeRef.current;
    lastTimeRef.current = time;

    rotationRef.current = (rotationRef.current + (delta * 360) / 8000) % 360;
    if (discRef.current)
      discRef.current.style.transform = `rotate(${rotationRef.current}deg)`;

    reqRef.current = requestAnimationFrame(rotate);
  };

  const handleTogglePlay = () => {
    const willPlay = !isPlaying;
    if (willPlay) {
      // start rotation
      reqRef.current = requestAnimationFrame(rotate);
      // load and play current video
      if (videoRef.current) {
        if (videoRef.current.src !== window.location.origin + videos[currentIndex]) {
          videoRef.current.src = videos[currentIndex];
        }
        videoRef.current.play().catch(() => {});
      }
    } else {
      // pause rotation
      cancelAnimationFrame(reqRef.current);
      lastTimeRef.current = null;
      // pause video
      if (videoRef.current) videoRef.current.pause();
    }
    setIsPlaying(willPlay);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % videos.length;
    setCurrentIndex(nextIndex);
    if (videoRef.current) {
      const v = videoRef.current;
      v.pause();
      v.src = videos[nextIndex];
      // Ensure play after load when already playing
      const playIfReady = () => {
        if (isPlaying) v.play().catch(() => {});
        v.removeEventListener('loadeddata', playIfReady);
      };
      v.addEventListener('loadeddata', playIfReady);
      v.load();
      // Try immediate play as well (some browsers allow it)
      if (isPlaying) v.play().catch(() => {});
    }
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + videos.length) % videos.length;
    setCurrentIndex(prevIndex);
    if (videoRef.current) {
      const v = videoRef.current;
      v.pause();
      v.src = videos[prevIndex];
      const playIfReady = () => {
        if (isPlaying) v.play().catch(() => {});
        v.removeEventListener('loadeddata', playIfReady);
      };
      v.addEventListener('loadeddata', playIfReady);
      v.load();
      if (isPlaying) v.play().catch(() => {});
    }
  };

  useEffect(() => {
    return () => cancelAnimationFrame(reqRef.current);
  }, []);

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Rotating Disc */}
      <div
        ref={discRef}
        className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
        style={{ transformOrigin: '50% 50%' }}
      >
        {/* Outer Vinyl */}
        <Image
          src="/vinyl.jpg"
          alt="Vinyl record"
          fill
          className="object-contain rounded-full select-none pointer-events-none"
          priority
        />

        {/* Inner Video (clipped circle) */}
        <div className="absolute left-1/2 top-1/2 w-2/3 h-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden border-[3px] border-zinc-800 shadow-md">
          <video
            ref={videoRef}
            src={videos[currentIndex]}
            className="w-full h-full object-cover"
            playsInline
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={handlePrev}
          className="bg-gray-800 text-white text-2xl w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
        >
          ‹
        </button>

        <button
          onClick={handleTogglePlay}
          className="bg-black text-white text-3xl w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          {isPlaying ? '❚❚' : '►'}
        </button>

        <button
          onClick={handleNext}
          className="bg-gray-800 text-white text-2xl w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default RotatingDisc;
