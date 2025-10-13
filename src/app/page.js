'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import SplashScreen from '@/components/SplashScreen';
import LightRays from '@/components/light';

// Dynamically import components to avoid hydration issues
const Navbar = dynamic(() => import('@/components/navbar'), { ssr: false });
const HeroSection = dynamic(() => import('@/components/HeroSection'), { ssr: false });
const Sponsors = dynamic(() => import('@/components/Sponsors'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });
const MusicPlayer = dynamic(() => import('@/components/MusicPlayer'), { ssr: false });

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  useEffect(() => {
    document.body.classList.add('bg-fixed', 'bg-cover', 'bg-center');
    return () => {
      document.body.classList.remove('bg-fixed', 'bg-cover', 'bg-center');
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
    <main className="min-h-screen flex flex-col relative overflow-hidden bg-fixed bg-center bg-gradient-to-b from-black via-purple-950/40 to-black">
      {showSplash ? (
        <SplashScreen 
          onComplete={handleSplashComplete}
          onSoundToggle={handleSoundToggle}
        />
      ) : (
        <>
          <Navbar />
          {/* ...existing code... */}
          
          {/* Responsive wrapper for main content */}
          <div className="absolute inset-0 bg-black/45 z-0"></div>
          <div className="flex-1 flex flex-col items-center justify-center z-10 px-4 sm:px-6 lg:px-8 w-full">
            <HeroSection />
          </div>
          
          <Sponsors />
          <Footer />
          <MusicPlayer soundEnabled={isSoundEnabled} />
        {/* Light rays effect covers the full viewport, topmost layer */}
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999, pointerEvents: 'none' }}>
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
      </>
    )}
  </main>
  );
}