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
        margin: 0,
        padding: 0,
        overflow: 'hidden'
      }}
    >
      <img 
        ref={imgRef}
        src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760970975/kashish-2k25_kukt9k.png" 
        alt="Kashish 2K25" 
        className="max-w-none landing-logo"
        style={{
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
          animation: 'fadeIn 0.8s ease-in-out forwards',
          opacity: 0,
          transition: 'transform 0.2s ease-out'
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

        /* ✅ Default (mobile) - zoomed in */
        .landing-logo {
          max-width: 110vw;
          max-height: 110vh;
        }

        /* ✅ Tablets and small laptops */
        @media (min-width: 640px) {
          .landing-logo {
            max-width: 90vw;
            max-height: 90vh;
          }
        }

        /* ✅ Large screens */
        @media (min-width: 1024px) {
          .landing-logo {
            max-width: 85vw;
            max-height: 85vh;
          }
        }
      `}</style>
    </div>
  );
}
