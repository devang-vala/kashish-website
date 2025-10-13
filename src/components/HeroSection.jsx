'use client';

import { useEffect, useState, useRef } from 'react';
import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import BlurText from "./BlurText";
import SimpleTargetCursor from './SimpleTargetCursor';
import ScrambleText from './ScrambleText';
import ScrollReveal from './ScrollReveal.jsx';
import './ScrollReveal.css';

const headingFont = localFont({
  src: '../app/fonts/Boldonse-Regular.ttf',
});

const bodyFont = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const HeroSection = () => {
  useEffect(() => {
    try {
      const t = localStorage.getItem('theme');
      if (t === 'dark' || (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  }, []);

  const [isClient, setIsClient] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const startScroll = window.innerHeight * 0.3;
      const endScroll = window.innerHeight;

      if (scrollY < startScroll) setScrollProgress(0);
      else if (scrollY > endScroll) setScrollProgress(1);
      else setScrollProgress((scrollY - startScroll) / (endScroll - startScroll));

      setParallaxOffset(scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (videoRef.current) console.log('Video setup ready - add video file later');
  }, []);

  return (
    <div className={bodyFont.className}>
      <SimpleTargetCursor spinDuration={2} hideDefaultCursor={true} />

      {/* Hero Section with padding below navbar */}
      <section className="relative h-screen w-full overflow-hidden pt-24">
        <div className="absolute inset-0 w-full h-full z-0"></div>

        {/* Title */}
        <div 
          className="fixed z-20 flex flex-col items-center px-4 transition-all duration-700 ease-in-out"
          style={{
            left: scrollProgress > 0.4 ? '70%' : '50%',
            top: scrollProgress > 0.4 ? '35%' : '10rem',
            transform: scrollProgress > 0.4 
              ? `translateX(-50%) translateY(-50%) scale(${1 + scrollProgress * 0.5})` 
              : `translateX(-50%) scale(${1 - scrollProgress * 0.2})`,
          }}
        >
          {/* KASHISH Title */}
          <div className="text-center mb-6 cursor-pointer">
            <h1 
              className="font-black tracking-tight leading-none"
              style={{ 
                fontFamily: headingFont.style.fontFamily,
                fontSize: scrollProgress > 0.4 
                  ? 'clamp(8rem, 22vw, 20rem)' 
                  : 'clamp(4rem, 10vw, 10rem)',
                transition: 'font-size 0.7s ease-in-out',
              }}
            >
              <ScrambleText 
                text={scrollProgress > 0.4 ? "THEME" : "KASHISH"}
                scrambleSpeed={30}
                scrambleWords={
                  scrollProgress > 0.4 
                    ? ['MUSIC', 'VIBES', 'PARTY'] 
                    : ['SVNIT', 'COLLEGE', 'FRESHERS', 'FEST']
                }
                className={`text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500
                  ${scrollProgress > 0.4 
                    ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-right'
                    : 'text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] text-center'}
                `}
/>


            </h1>
          </div>

          {/* 2k25 + Evenly Placed Disco Balls */}
          <div 
            className="text-center mb-6 cursor-pointer flex items-center justify-center gap-10 sm:gap-12 md:gap-16 lg:gap-20 mt-4 sm:mt-6 transition-opacity duration-700"
            style={{
              opacity: scrollProgress > 0.4 ? 0 : 1,
              pointerEvents: scrollProgress > 0.4 ? 'none' : 'auto',
            }}
          >
            {/* Left Disco Ball */}
            <img 
              src="/disco.png" 
              alt="Left disco ball" 
              className="w-16 sm:w-20 md:w-24 lg:w-32 xl:w-36 pointer-events-none"
              style={{
                opacity: 0.85,
                animation: 'discoSwing 3s ease-in-out infinite 0.5s, discoSpin 8s linear infinite reverse',
                filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
              }}
            />

            {/* 2k25 Text */}
            <h2 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-wide"
              style={{ fontFamily: headingFont.style.fontFamily }}
            >
              <ScrambleText 
                text="2k25"
                scrambleSpeed={30}
                scrambleWords={['2k24', '2k23', '2k22', '2k21', '2k20', '2k19', '2k18']}
                className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
              />
            </h2>

            {/* Right Disco Ball */}
            <img 
              src="/disco.png" 
              alt="Right disco ball" 
              className="w-16 sm:w-20 md:w-24 lg:w-32 xl:w-36 pointer-events-none"
              style={{
                opacity: 0.85,
                animation: 'discoSwing 3s ease-in-out infinite 0.5s, discoSpin 8s linear infinite',
                filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
              }}
            />
          </div>
          
          {/* Tagline */}
          <div 
            className="text-center max-w-3xl px-4 transition-opacity duration-700"
            style={{
              opacity: scrollProgress > 0.4 ? 0 : 1,
              pointerEvents: scrollProgress > 0.4 ? 'none' : 'auto',
            }}
          >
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
          <div className="max-w-6xl mx-auto">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white mb-8 lg:text-left text-center">
              Kashish embraces Coachella's vibrant spirit, chanelling its iconic spirit of boundless creativity and authentic self-expression.
            </p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white mb-8 lg:text-left text-center">
              This theme is a deliberate reflection of our shared core values: a celebration of diverse musical artistry, a platform for bold visual and performance creativity, and, most importantly, the power of building a vibrant, inclusive community.
            </p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white lg:text-left text-center">
              By fusing Kashish's unique identity with Coachella's legendary energy, we create an unforgettable experience where every moment is designed to inspire connection and collective joy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
