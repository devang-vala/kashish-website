// src/app/events/page.jsx
'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/navbar';
import LightRays from '@/components/light.jsx'; // Assuming LightRays is the component for light effects
import EventGrid from '@/components/EventGrid'; // New component
import { FiCalendar, FiArrowLeft } from 'react-icons/fi'; // Icons for visual appeal
// import ContactSection from "@/components/Glass_effect/ContactSection";


// Dynamically import components
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });

export default function EventsPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Apply background classes
    document.body.classList.add('bg-fixed', 'bg-cover', 'bg-center');

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.body.classList.remove('bg-fixed', 'bg-cover', 'bg-center');
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main
      className="min-h-screen flex flex-col relative overflow-hidden bg-fixed bg-center pt-20" // Added pt-20 to push content below fixed navbar
      style={{
        backgroundImage: "url('/mountainbg.jpg')", // Reusing your bg image
        backgroundSize: 'cover',
        backgroundPosition: 'center bottom',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Parallax background.png layer */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transform: `translate3d(0, ${scrollY * 0.3}px, 0) scale(1.05)`,
          willChange: 'transform',
          zIndex: 1,
          opacity: Math.max(0.5, 1 - scrollY / 1500), // Slightly visible even when scrolled
          transition: 'transform 0.1s ease-out',
          backfaceVisibility: 'hidden',
        }}
      />

      <Navbar />

      <div className="flex-1 flex flex-col items-center justify-start z-20 px-4 sm:px-6 lg:px-8 w-full py-16">
        {/* Events Header */}
        <header className="text-center mb-16 mt-8 w-full max-w-7xl">
          <div className="flex items-center justify-center space-x-2 text-white/70 mb-2">
            <FiCalendar className="text-xl text-pink-400" />
            <p className="text-sm uppercase tracking-widest">Kashish 2K25</p>
          </div>
          <h1
            className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400"
            style={{ fontFamily: 'var(--font-baldonse)' }}
          >
            EVENTS
          </h1>
          <p className="text-xl text-white/80 mt-4 max-w-3xl mx-auto">
            Browse, filter, and register for all the festival events across Music, Dance, Art, and Tech categories.
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mx-auto rounded-full mt-4"></div>
        </header>

        {/* Event Grid Section */}
        <section className="w-full max-w-7xl">
          <EventGrid />
        </section>
      </div>

      <Footer />

      {/* Light rays effect */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 5, pointerEvents: 'none' }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#e8d8ff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={false} // Disabled for static page
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>
    </main>
  );
}
