'use client';

import { useEffect, useRef } from 'react';
import EventTagline from '../EventTagline';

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
      className="w-screen h-screen flex flex-col items-center justify-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('/home/home-landing.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        margin: 0,
        padding: 0,
        paddingTop: '80px', // Add gap from navbar
        overflow: 'hidden'
      }}
    >
      {/* Main Kashish 2K25 Logo */}
      <img 
        ref={imgRef}
        src="/home/kashish-2k25.png" 
        alt="Kashish 2K25" 
        className="max-w-none"
        style={{
          width: 'auto',
          height: 'auto',
          maxWidth: '55vw',
          maxHeight: '45vh',
          objectFit: 'contain',
          animation: 'fadeIn 2s ease-in-out forwards',
          opacity: 0,
          transition: 'transform 0.2s ease-out'
        }}
      />

      {/* Event Tagline Component */}
      <EventTagline 
        texts={[
          "🎉 Freshers Party",
          "🎭 Cultural Night", 
          "💻 Tech Fest",
          "🕺 Dance Battle"
        ]}
        autoRotate={true}
        rotationInterval={2500}
        className="animate-slideUp"
        style={{
          marginTop: '80px', // Much larger gap - pushed way down
          animationDelay: '1.5s',
          animationFillMode: 'both'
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

        @keyframes slideUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}