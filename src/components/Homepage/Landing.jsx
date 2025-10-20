'use client';

import { useEffect, useRef } from 'react';

export default function Landing() {
  const imgRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (imgRef.current) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        const moveX = ((clientX / innerWidth) - 0.5) * 40;
        const moveY = ((clientY / innerHeight) - 0.5) * 40;

        // Slight left offset for desktop
        const desktopOffsetX = innerWidth >= 1024 ? -50 : 0;

        imgRef.current.style.transform = `translate(calc(-50% + ${moveX + desktopOffsetX}px), calc(-50% + ${moveY}px))`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <img
        ref={imgRef}
        src="/home/kashish-2k25.png"
        alt="Kashish 2K25"
        className="absolute top-1/2 left-1/2 landing-logo"
      />

      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: scale(0.8) translate(-50%, -50%);
          }
          100% {
            opacity: 1;
            transform: scale(1) translate(-50%, -50%);
          }
        }

        .landing-logo {
          transform: translate(-50%, -50%);
          max-width: 100vw;   /* Prevent horizontal overflow */
          max-height: 100vh;
          object-fit: contain;
          opacity: 0;
          animation: fadeIn 0.8s ease-in-out forwards;
          transition: transform 0.2s ease-out;
        }

        @media (min-width: 640px) {
          .landing-logo {
            max-width: 90vw;
            max-height: 90vh;
          }
        }

        @media (min-width: 1024px) {
          .landing-logo {
            max-width: 75vw;
            max-height: 75vh;
          }
        }
      `}</style>
    </div>
  );
}
