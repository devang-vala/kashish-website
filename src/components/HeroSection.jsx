// app/components/HeroSection.jsx
'use client';

import { useEffect, useState, useRef } from 'react';
import BlurText from "./BlurText";
import SimpleTargetCursor from './SimpleTargetCursor';
import ScrambleText from './ScrambleText';
import ScrollReveal from './ScrollReveal.jsx';
import './ScrollReveal.css';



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
      
  // update local parallax offset for hero foreground
  setParallaxOffset(scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // theme and scroll tracking handled via scrollProgress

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
          {/* Background is handled globally in page.js; overlays removed as requested */}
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
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] 2xl:text-[16rem] font-black tracking-tight leading-none"
              style={{ 
                fontFamily: 'var(--font-baldonse)',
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
          
          {/* 2k25 with disco balls on sides */}
          <div className="text-center mb-6 cursor-pointer flex items-center justify-center">
            {/* Left Disco Ball (aligned to match right) */}
            <img 
              src="/disco.png" 
              alt="" 
              className="w-16 sm:w-20 md:w-24 lg:w-32 xl:w-36 pointer-events-none"
              style={{
                opacity: 0.85,
                // Match the right disco ball timing & mirrored spin so they align visually
                animation: 'discoSwing 3s ease-in-out infinite 0.5s, discoSpin 8s linear infinite reverse',
                filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
                marginRight: '2rem',
              }}
            />
            
            {/* 2k25 Text */}
            <h2 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-wide"
              style={{ 
                fontFamily: 'var(--font-baldonse)',
              }}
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

     {/* Theme Section - Standalone section after hero */}
<section className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 z-50">
  <div className="w-full max-w-6xl mx-auto text-center">
    {/* THEME Heading - Larger and Silvery White */}
    <ScrollReveal
      text="THEME"
      containerClassName="theme-heading-container mb-16"
      textClassName="theme-heading-text"
      rotationEnd="top center"
      wordAnimationEnd="top center"
    />

    {/* Theme Description - Larger and Silvery White */}
    <div className="max-w-6xl mx-auto">
      <ScrollReveal
        text="Kashish embraces Coachella's vibrant spirit, chanelling its iconic spirit of boundless creativity and authentic self-expression."
        textClassName="theme-desc-text text-xl md:text-2xl lg:text-3xl leading-relaxed"
        containerClassName="theme-desc-container mb-8 text-center"
        rotationEnd="top center"
        wordAnimationEnd="top center"
      />
      
      <ScrollReveal
        text="This theme is a deliberate reflection of our shared core values: a celebration of diverse musical artistry, a platform for bold visual and performance creativity, and, most importantly, the power of building a vibrant, inclusive community."
        textClassName="theme-desc-text text-xl md:text-2xl lg:text-3xl leading-relaxed"
        containerClassName="theme-desc-container mb-8 text-center"
        rotationEnd="top center"
        wordAnimationEnd="top center"
      />
      
      <ScrollReveal
        text="By fusing Kashish's unique identity with Coachella's legendary energy, we create an unforgettable experience where every moment is designed to inspire connection and collective joy."
        textClassName="theme-desc-text text-xl md:text-2xl lg:text-3xl leading-relaxed"
        containerClassName="theme-desc-container text-center"
        rotationEnd="top center"
        wordAnimationEnd="top center"
      />
    </div>
  </div>
</section>
    </>
  );
};

export default HeroSection;