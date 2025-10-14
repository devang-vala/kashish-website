'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/navbar';
import SplashScreen from '@/components/SplashScreen';
import LightRays from '@/components/light';
import CountdownAndStats from '@/components/CountdownAndStats';
import DecorativeOverlay from '@/components/DecorativeOverlay';
import CircularGallery from '@/components/CircularGallery'


// Dynamically import components to avoid hydration issues
const HeroSection = dynamic(() => import('@/components/HeroSection'), { ssr: false });
const Sponsors = dynamic(() => import('@/components/Sponsors'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });
const MusicPlayer = dynamic(() => import('@/components/MusicPlayer'), { ssr: false });

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

export default function Home() {
  // Show splash screen on initial load
  const [showSplash, setShowSplash] = useState(true);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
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

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleSoundToggle = (enabled) => {
    setIsSoundEnabled(enabled);
    // You can add logic here to control the MusicPlayer
  };

  return (
    <>
      {/* Parallax background.png layer - smooth parallax effect */}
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
          opacity: Math.max(0, 1 - scrollY / 1500),
          transition: 'transform 0.1s ease-out',
          backfaceVisibility: 'hidden',
        }}
      />
      
      {showSplash ? (
        <SplashScreen 
          onComplete={handleSplashComplete}
          onSoundToggle={handleSoundToggle}
        />
      ) : (
        <main className="snap-container relative bg-fixed bg-center"
          style={{
            backgroundImage: "url('/mountainbg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed',
          }}
        >
          <Navbar />

          {/* PANEL 1: KASHISH Hero Section */}
          <section className="snap-section flex flex-col items-center justify-center z-20 px-4 sm:px-6 lg:px-8 w-full">
            <HeroSection />
          </section>

          {/* PANEL 2: Theme Section */}
          <section className="snap-section section-theme flex flex-col items-center justify-center z-30 px-4 py-20">
            <div className="w-full max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 
                  className="text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mb-4"
                  style={{ fontFamily: 'var(--font-baldonse)' }}
                >
                  THEME
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mx-auto rounded-full"></div>
              </div>
              <div className="flex flex-col items-center gap-8">
                <div className="w-full max-w-4xl flex flex-col justify-center">
                  <p className="theme-text text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white mb-8 text-center">
                    Kashish embraces Coachella's vibrant spirit, chanelling its iconic spirit of boundless creativity and authentic self-expression.
                  </p>
                  <p className="theme-text text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white mb-8 text-center">
                    This theme is a deliberate reflection of our shared core values: a celebration of diverse musical artistry, a platform for bold visual and performance creativity, and, most importantly, the power of building a vibrant, inclusive community.
                  </p>
                  <p className="theme-text text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white text-center">
                    By fusing Kashish's unique identity with Coachella's legendary energy, we create an unforgettable experience where every moment is designed to inspire connection and collective joy.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* PANEL 3: Events Section */}
          <section className="snap-section events-section flex flex-col items-center justify-center z-20 px-4 py-20">
            <div className="text-center mb-12">
              <h2 
                className="text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mb-4"
                style={{ fontFamily: 'var(--font-baldonse)' }}
              >
                EVENTS
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mx-auto rounded-full"></div>
            </div>
            <div style={{ height: '600px', position: 'relative', width: '100%' }}>
              <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02}/>
            </div>
          </section>

          {/* PANEL 4: Countdown, Sponsors, Footer */}
          <section className="snap-section flex flex-col items-center justify-start z-20 py-20">
            <div id="countdown-section" className="w-full mb-20">
              <CountdownAndStats />
            </div>
            <div className="w-full mb-20">
              <Sponsors />
            </div>
            <div className="w-full">
              <Footer />
            </div>
          </section>

          <MusicPlayer soundEnabled={isSoundEnabled} />
          
          {/* Light rays effect covers the full viewport, behind content */}
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 5, pointerEvents: 'none' }}>
            <LightRays
              raysOrigin="top-center"
              raysColor="#e8d8ff"
              raysSpeed={1.5}
              lightSpread={0.8}
              rayLength={1.2}
              followMouse={true}
              mouseInfluence={0.1}
              noiseAmount={0.1}
              distortion={0.05}
              className="custom-rays"
            />
          </div>
        </main>
      )}
    </>
  );
}