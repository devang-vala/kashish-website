// app/components/HeroSection.jsx
'use client';

import { useEffect, useState, useRef } from 'react';
import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import BlurText from "./BlurText";
import SimpleTargetCursor from './SimpleTargetCursor';
import ScrambleText from './ScrambleText';
import ScrollReveal from './ScrollReveal.jsx';
import './ScrollReveal.css';

// Local font for headings - EXACTLY like in AboutPage
const headingFont = localFont({
  src: '../app/fonts/Boldonse-Regular.ttf',
});

// Google font for body - EXACTLY like in AboutPage
const bodyFont = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const HeroSection = () => {
  // Apply theme preference at component mount
  useEffect(() => {
    try {
      const t = localStorage.getItem('theme');
      if (t === 'dark' || (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const [isClient, setIsClient] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const videoRef = useRef(null);

  // Hydration-safe: mark client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Track scroll progress for KASHISH text transition and parallax effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const startScroll = window.innerHeight * 0.3;
      const endScroll = window.innerHeight;
      
      if (scrollY < startScroll) {
        setScrollProgress(0);
      } else if (scrollY > endScroll) {
        setScrollProgress(1);
      } else {
        const progress = (scrollY - startScroll) / (endScroll - startScroll);
        setScrollProgress(progress);
      }
      
      setParallaxOffset(scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Video setup
  useEffect(() => {
    const setupVideo = async () => {
      if (videoRef.current) {
        try {
          console.log('Video setup ready - add video file later');
        } catch (err) {
          console.log('Video setup complete');
        }
      }
    };
    setupVideo();
  }, []);

  return (
    <div className={bodyFont.className}>
      {/* Target Cursor */}
      <SimpleTargetCursor 
        spinDuration={2}
        hideDefaultCursor={true}
      />

      {/* Hero Video/Image Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          {/* Background handled globally */}
        </div>

        {/* Main Title Section */}
        <div 
          className="fixed top-20 sm:top-24 md:top-32 z-20 flex flex-col items-center px-4 transition-all duration-700 ease-in-out w-full"
          style={{
            left: `${50 + (scrollProgress * 35)}%`,
            transform: `translateX(-50%) scale(${1 - (scrollProgress * 0.65)})`,
          }}
        >
          {/* KASHISH Title */}
          <div className="text-center mb-6  cursor-pointer">
            <h1 
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[4rem] xl:text-[6rem] 2xl:text-[10rem] font-black tracking-tight leading-none"
              style={{ 
                fontFamily: headingFont.style.fontFamily,
              }}
            >
              <ScrambleText 
  text="KASHISH"
  scrambleSpeed={30}
  scrambleWords={['SVNIT', 'KOLLEGE', 'FRESHERS', 'FEST']}
  className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
/>
</h1>
</div>

{/* 2k25 with disco balls */}
<div className="text-center mb-6 cursor-pointer flex items-center justify-center mt-4 sm:mt-6"> {/* Added margin-top */}
  <img 
    src="/disco.png" 
    alt="" 
    className="w-16 sm:w-20 md:w-24 lg:w-32 xl:w-36 pointer-events-none"
    style={{
      opacity: 0.85,
      animation: 'discoSwing 3s ease-in-out infinite 0.5s, discoSpin 8s linear infinite reverse',
      filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
      marginRight: '2rem',
    }}
  />
  
  <h2 
    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-wide"
    style={{ 
      fontFamily: headingFont.style.fontFamily,
    }}
  >
    <ScrambleText 
      text="2k25"
      scrambleSpeed={30}
      scrambleWords={['2k24', '2k23', '2k22', '2k21', '2k20', '2k19', '2k18']}
      className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
    />
  </h2>
            <img 
              src="/disco.png" 
              alt="" 
              className="w-16 sm:w-20 md:w-24 lg:w-32 xl:w-36 pointer-events-none"
              style={{
                opacity: 0.85,
                animation: 'discoSwing 3s ease-in-out infinite 0.5s, discoSpin 8s linear infinite reverse',
                filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
                marginLeft: '2rem',
              }}
            />
          </div>
          
          {/* The Ultimate Fresher's Experience */}
          <div className="text-center max-w-3xl px-4">
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-light text-white/95 leading-tight drop-shadow-2xl">
              <div>The Ultimate</div>
              <div>Fresher's Experience</div>
              <div>Awaits You</div>
            </div>
          </div>
        </div>
      </section>

      {/* Theme Section */}
      <section className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 z-50">
        <div className="w-full max-w-6xl mx-auto text-center">
          {/* THEME Heading */}
          <ScrollReveal
            text="THEME"
            containerClassName="theme-heading-container mb-16"
            textClassName="theme-heading-text"
            rotationEnd="top center"
            wordAnimationEnd="top center"
          />

          {/* Theme Description */}
          <div className="max-w-6xl mx-auto">
            <ScrollReveal
              text="Kashish embraces Coachella's vibrant spirit, chanelling its iconic spirit of boundless creativity and authentic self-expression."
              textClassName="theme-desc-text"
              containerClassName="theme-desc-container mb-8 text-center"
              rotationEnd="top center"
              wordAnimationEnd="top center"
            />
            
            <ScrollReveal
              text="This theme is a deliberate reflection of our shared core values: a celebration of diverse musical artistry, a platform for bold visual and performance creativity, and, most importantly, the power of building a vibrant, inclusive community."
              textClassName="theme-desc-text"
              containerClassName="theme-desc-container mb-8 text-center"
              rotationEnd="top center"
              wordAnimationEnd="top center"
            />
            
            <ScrollReveal
              text="By fusing Kashish's unique identity with Coachella's legendary energy, we create an unforgettable experience where every moment is designed to inspire connection and collective joy."
              textClassName="theme-desc-text"
              containerClassName="theme-desc-container text-center"
              rotationEnd="top center"
              wordAnimationEnd="top center"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;