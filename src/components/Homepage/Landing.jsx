'use client';

import { useEffect, useRef } from 'react';

export default function Landing() {
  const imgRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (imgRef.current) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        // Calculate movement (max 20px in any direction)
        const moveX = ((clientX / innerWidth) - 0.5) * 40;
        const moveY = ((clientY / innerHeight) - 0.5) * 40;
        
        imgRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('/home/home-landing.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        margin: 0,
        padding: 0,
        overflow: 'hidden'
      }}
    >
      <img 
        ref={imgRef}
        src="/home/kashish-2k25.png" 
        alt="Kashish 2K25" 
        className="max-w-none"
        style={{
          width: 'auto',
          height: 'auto',
          maxWidth: '104vw',
          maxHeight: '104vh',
          objectFit: 'contain',
          animation: 'fadeIn 2s ease-in-out forwards',
          opacity: 0,
          transition: 'transform 0.3s ease-out'
        }}
      />

      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}