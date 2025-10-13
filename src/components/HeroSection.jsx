// app/components/HeroSection.jsx
'use client';

import { useEffect, useState, useRef } from 'react';
import BlurText from "./BlurText";
import SimpleTargetCursor from './SimpleTargetCursor';
import ScrambleText from './ScrambleText';

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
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
      
      // Calculate parallax offset
      setParallaxOffset(scrollY);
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
          {/* Mountain Background - Fixed, stays throughout entire page */}
          <div 
            className="fixed top-0 left-0 w-screen h-screen object-cover z-0"
            style={{
              backgroundImage: "url('/mountainbg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          
          {/* Foreground Background.png - Parallax effect (moves on scroll) */}
          <div 
            className="fixed bottom-0 left-0 w-screen pointer-events-none z-5"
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
          <div className="fixed top-0 left-0 w-screen h-screen bg-gradient-to-br from-purple-900/15 via-pink-800/10 to-black/30 z-10 pointer-events-none"></div>
          <div className="fixed top-0 left-0 w-screen h-screen bg-black/10 z-10 pointer-events-none"></div>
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

      {/* Content Section - Below the video/image */}
      <section className="relative bg-transparent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          
          {/* Countdown Timer */}
          <div className="mb-16 max-w-4xl w-full">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="group text-center cursor-target">
                <div className="bg-black/40 backdrop-blur-lg border border-white/20 rounded-2xl p-6 sm:p-8 transform group-hover:scale-105 group-hover:border-purple-400/50 transition-all duration-300 shadow-2xl">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 font-mono drop-shadow-lg">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-white/80 text-sm sm:text-base uppercase tracking-wider font-medium">
                    {unit}
                  </div>
                </div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-16 z-20">
          <button className="cursor-target group relative bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-2xl transform hover:scale-105 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-white/30">
            <span className="relative z-10 flex items-center gap-3 drop-shadow-lg">
              Register Now
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </button>
          
          <button className="cursor-target group relative border-2 border-white/40 text-white px-10 py-5 rounded-2xl text-lg font-bold backdrop-blur-lg transform hover:scale-105 hover:border-white hover:bg-white/10 transition-all duration-300 shadow-2xl">
            <span className="relative z-10 flex items-center gap-3 drop-shadow-lg">
              View Schedule
              <svg className="w-5 h-5 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-white/5 rounded-2xl scale-0 group-hover:scale-100 transition-transform duration-300"></div>
          </button>
        </div>

        {/* Stats Bar */}
        <div className="bg-black/40 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-4xl w-full shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { number: '50+', label: 'Events' },
              { number: '1000+', label: 'Participants' },
              { number: '3', label: 'Days' },
              { number: '25+', label: 'Colleges' }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2 drop-shadow-lg">
                  {stat.number}
                </div>
                <div className="text-white/80 text-sm uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

          {/* Scroll Indicator */}
          <div className="mt-8">
            <div className="flex flex-col items-center gap-2 text-white/80">
              <span className="text-sm font-medium drop-shadow-lg">More to Explore</span>
              <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center backdrop-blur-sm">
                <div className="w-1 h-3 bg-white/80 rounded-full mt-2 animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Controls - Hidden for now, will be used later */}
      {/*
      <div className="fixed bottom-4 right-4 z-30">
        <button 
          onClick={() => {
            if (videoRef.current) {
              if (videoRef.current.muted) {
                videoRef.current.muted = false;
              } else {
                videoRef.current.muted = true;
              }
            }
          }}
          className="bg-black/50 backdrop-blur-sm text-white p-3 rounded-full border border-white/20 hover:bg-black/70 transition-all duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M12 6a9 9 0 010 12m-4.5-9.5L12 12l-4.5 4.5" />
          </svg>
        </button>
      </div>
      */}
    </>
  );
};

export default HeroSection;