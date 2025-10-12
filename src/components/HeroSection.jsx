// app/components/HeroSection.jsx
'use client';

import { useEffect, useState, useRef } from 'react';
import BlurText from "./BlurText";
import SimpleTargetCursor from './SimpleTargetCursor';

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);
  const videoRef = useRef(null);

  // Hydration-safe: mark client-side rendering
  useEffect(() => {
    setIsClient(true);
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
        {/* Background - Currently Image, Ready for Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          {/* Static Image Background - Replace with video later */}
          <div 
            className="fixed top-0 left-0 w-screen h-screen object-cover z-0"
            style={{
              backgroundImage: "url('/mountainbg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat"
            }}
          />
          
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
          
          {/* Video Overlay for better text readability */}
          <div className="fixed top-0 left-0 w-screen h-screen bg-gradient-to-br from-purple-900/40 via-pink-800/30 to-black/60 z-10 pointer-events-none"></div>
          <div className="fixed top-0 left-0 w-screen h-screen bg-black/20 z-10 pointer-events-none"></div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden z-1">
          {/* Floating Particles */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-float"
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                background: `hsl(${280 + i * 30}, 70%, 60%)`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.6 + 0.2,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${8 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        {/* Tagline - Left aligned, below navbar */}
        <div className="absolute top-28 left-0 z-10 px-4 sm:px-6 lg:px-12">
          <div className="text-left">
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white/95 leading-tight drop-shadow-2xl">
              <div>The Ultimate</div>
              <div>Fresher's Experience</div>
              <div>Awaits You</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section - Below the video/image */}
      <section className="relative bg-black py-16">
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