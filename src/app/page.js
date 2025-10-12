'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import SplashScreen from '@/components/SplashScreen';

// Dynamically import components to avoid hydration issues
const Navbar = dynamic(() => import('@/components/navbar'), { ssr: false });
const HeroSection = dynamic(() => import('@/components/HeroSection'), { ssr: false });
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
/*
  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: "url('/background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      
      <Navbar/>
      <div className="absolute inset-0 bg-black/45 z-0"></div>
      <div className="flex-1 flex flex-col items-center justify-center z-10 px-4 sm:px-6 lg:px-8">
        <BlurText
          text="The Unforgettable Fresher's Party is"
          delay={250}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-3 sm:mb-4 md:mb-5 text-white hero-title text-center"
        />
        <SplitText
          text="Coming Soon..."
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-center text-white p-4 sm:p-5 md:p-6 lg:p-7 mb-3 sm:mb-4 md:mb-5 section-heading"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
          showCapImage={true}
          capImagePath="/cap.png"
          capDelay={0.1}
          capDuration={1.2}
          capSize={100}
          capTop={-50}
          capLeft={0}
          capTranslateX={-15}
        />

        <Typewriter
          text="stay tuned for more updates..."
          delayBetweenChars={60}
          pauseAfterFinish={1200}
          fadeDuration={600}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-6 sm:mb-7 md:mb-8 hero-title text-center"
        />

      </div>
      <div className="z-10 ">
        <WaveAnimation />
      </div>
      <Footer />
      <MusicPlayer/>
    </main>
  );
  */

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden bg-fixed bg-cover bg-center"
      style={{
        backgroundImage: "url('/background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {showSplash ? (
        <SplashScreen 
          onComplete={handleSplashComplete}
          onSoundToggle={handleSoundToggle}
        />
      ) : (
        <>
          <Navbar />
          {/* Responsive wrapper for main content */}
          <div className="absolute inset-0 bg-black/45 z-0"></div>
          <div className="flex-1 flex flex-col items-center justify-center z-10 px-4 sm:px-6 lg:px-8 w-full">
            <HeroSection />
          </div>
          <div className="z-10 w-full">
            <WaveAnimation />
          </div>
          <Footer />
          <MusicPlayer soundEnabled={isSoundEnabled} />
        </>
      )}
    </main>
  );
}