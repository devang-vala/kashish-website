// app/components/HeroSection.jsx
'use client';

import { useEffect, useState, useRef } from 'react';
import BlurText from "./BlurText";
import SimpleTargetCursor from './SimpleTargetCursor';
import ScrambleText from './ScrambleText';
import VariableProximityText from './VariableProximity';
import './VariableProximity.css';

const HeroSection = () => {
  // Apply theme preference at component mount (user requested theme script inside HeroSection)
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

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const videoRef = useRef(null);

  // Hydration-safe: mark client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Track scroll progress for KASHISH text transition and parallax effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const startScroll = window.innerHeight * 0.3; // Start at 30% of viewport
      const endScroll = window.innerHeight; // Complete at 100vh
      
      // Calculate scroll progress for text transition
      if (scrollY < startScroll) {
        setScrollProgress(0);
      } else if (scrollY > endScroll) {
        setScrollProgress(1);
      } else {
        const progress = (scrollY - startScroll) / (endScroll - startScroll);
        setScrollProgress(progress);
      }
      
      // no local parallax -- page background covers full viewport
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Countdown Timer
  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date('2025-02-15T00:00:00');
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    if (isClient) {
      setTimeLeft(calculateTimeLeft());
      const timer = setInterval(() => {
        setTimeLeft(calculateTimeLeft());
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isClient]);

  // Video setup - keeping this for when you add video later
  useEffect(() => {
    // This will be used when you add video
    const setupVideo = async () => {
      if (videoRef.current) {
        try {
          // Video code will go here later
          console.log('Video setup ready - add video file later');
        } catch (err) {
          console.log('Video setup complete');
        }
      }
    };

    setupVideo();
  }, []);

  return (
    <>
      {/* Target Cursor */}
      <SimpleTargetCursor 
        spinDuration={2}
        hideDefaultCursor={true}
      />

      {/* Hero Video/Image Section - Full viewport height */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background - With Parallax Effect */}
        <div className="absolute inset-0 w-full h-full z-0">
          {/* Mountain Background - covers only this section (absolute) */}
          <div 
            className="absolute inset-0 w-full h-full object-cover z-0"
            style={{
              backgroundImage: "url('/mountainbg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          
          {/* Foreground Background.png - Parallax effect (moves on scroll) */}
          <div 
            className="absolute bottom-0 left-0 w-full pointer-events-none z-5"
            style={{
              height: 'auto',
              minHeight: '60vh',
              backgroundImage: "url('/background.png')",
              backgroundSize: "contain",
              backgroundPosition: "bottom center",
              backgroundRepeat: "no-repeat",
              aspectRatio: 'auto',
              transform: `translateY(${parallaxOffset * 0.5}px)`,
              transition: 'transform 0.05s ease-out',
            }}
          >
            <img 
              src="/background.png" 
              alt="" 
              className="w-full h-auto opacity-0"
              style={{
                display: 'block',
              }}
            />
          </div>
          
          {/* Video Element - Commented out but ready for use */}
          {/*
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
            poster="/video-poster.jpg"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            <source src="/hero-video.webm" type="video/webm" />
          </video>
          */}
          
          {/* Video Overlay for better text readability - Reduced opacity */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/15 via-pink-800/10 to-black/30 z-10 pointer-events-none"></div>
          <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none"></div>
        </div>

        {/* Main Title Section - Transitions from center to right */}
        <div 
          className="fixed top-20 sm:top-24 md:top-32 z-20 flex flex-col items-center px-4 transition-all duration-700 ease-in-out w-full"
          style={{
            left: `${50 + (scrollProgress * 35)}%`,
            transform: `translateX(-50%) scale(${1 - (scrollProgress * 0.65)})`,
          }}
        >
          {/* KASHISH Title with scramble effect */}
          <div className="text-center mb-2 sm:mb-4 cursor-pointer">
            <h1 
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] 2xl:text-[16rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 tracking-tight leading-none"
              style={{ 
                fontFamily: 'var(--font-baldonse)',
              }}
            >
              <ScrambleText 
                text="KASHISH"
                scrambleSpeed={30}
                scrambleWords={['SVNIT', 'KOLLEGE', 'FRESHERS', 'FEST']}
              />
            </h1>
          </div>
          
          {/* 2k25 with disco balls on sides */}
          <div className="text-center mb-6 cursor-pointer flex items-center justify-center">
            {/* Left Disco Ball */}
            <img 
              src="/disco.png" 
              alt="" 
              className="w-16 sm:w-20 md:w-24 lg:w-32 xl:w-36 pointer-events-none"
              style={{
                opacity: 0.85,
                animation: 'discoSwing 3s ease-in-out infinite, discoSpin 8s linear infinite',
                filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
                marginRight: '2rem',
              }}
            />
            
            {/* 2k25 Text */}
            <h2 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 tracking-wide"
              style={{ 
                fontFamily: 'var(--font-baldonse)',
              }}
            >
              <ScrambleText 
                text="2k25"
                scrambleSpeed={30}
                scrambleWords={['2k24', '2k23', '2k22', '2k21', '2k20', '2k19', '2k18']}
              />
            </h2>
            
            {/* Right Disco Ball */}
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
      {/* Theme overlay: centered and appears while title moves right */}
      <div
        aria-hidden="false"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 22 }}
      >
        <div
          className="w-full max-w-4xl mx-auto text-center transition-all duration-300"
          style={{
            pointerEvents: 'auto',
            transform: `translateY(${(1 - Math.min(Math.max((scrollProgress - 0.05) / 0.4, 0), 1)) * 10}px) scale(${0.95 + Math.min(Math.max((scrollProgress - 0.05) / 0.4, 0), 1) * 0.05})`,
            opacity: Math.min(Math.max((scrollProgress - 0.05) / 0.4, 0), 1),
          }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 sm:mb-12 text-silvery-white">
            <VariableProximityText
              text="THEME"
              fontFamily="Boldose, sans-serif"
              className="theme-heading"
            />
          </h1>

          <div className="text-lg sm:text-xl md:text-2xl leading-relaxed sm:leading-loose text-silvery-white">
            <VariableProximityText
              text="Kashish embraces Coachella's vibrant spirit, chanelling its iconic spirit of boundless creativity and authentic self-expression. This theme is a deliberate reflection of our shared core values: a celebration of diverse musical artistry, a platform for bold visual and performance creativity, and, most importantly, the power of building a vibrant, inclusive community. By fusing Kashish's unique identity with Coachella's legendary energy, we create an unforgettable experience where every moment is designed to inspire connection and collective joy."
              fontFamily="Lato, sans-serif"
              className="theme-description"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;