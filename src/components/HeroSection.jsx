'use client';

import { useEffect, useState, useRef } from 'react';
import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurText from "./BlurText";
import SimpleTargetCursor from './SimpleTargetCursor';
import ScrambleText from './ScrambleText';
import ScrollReveal from './ScrollReveal.jsx';
import './ScrollReveal.css';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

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
  const [hideHero, setHideHero] = useState(false);
  const kashishWrapperRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => setIsClient(true), []);

  // Use IntersectionObserver to detect when hero section is out of view
  useEffect(() => {
    if (!isClient || typeof window === 'undefined') return;

    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          console.log('Hero visible:', entry.isIntersecting, 'Ratio:', entry.intersectionRatio);
          // Hide hero elements when section is less than 50% visible
          setHideHero(entry.intersectionRatio < 0.5);
        });
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        root: null, // viewport
      }
    );

    observer.observe(heroSection);

    return () => {
      observer.disconnect();
    };
  }, [isClient]);

  // GSAP ScrollTrigger for parallax effects on theme text (in page.js now)
  useEffect(() => {
    if (!isClient || typeof window === 'undefined') return;

    const timer = setTimeout(() => {
      // Clear any existing ScrollTriggers
      ScrollTrigger.getAll().forEach(st => st.kill());

      // Add parallax to theme section content
      const themeTexts = document.querySelectorAll('.theme-text');
      if (themeTexts.length > 0) {
        gsap.fromTo(themeTexts,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 1,
            scrollTrigger: {
              trigger: '.section-theme',
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
              markers: false,
            }
          }
        );
      }

      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [isClient]);

  useEffect(() => {
    if (videoRef.current) console.log('Video setup ready - add video file later');
  }, []);

  return (
    <div className={bodyFont.className}>
      <SimpleTargetCursor spinDuration={2} hideDefaultCursor={true} />

      {/* Hero Section with padding below navbar */}
      <section className="hero relative h-screen w-full overflow-hidden pt-24 ">
        <div className="absolute inset-0 w-full h-full z-0"></div>

        {/* Title - will hide on scroll */}
        <div 
          ref={kashishWrapperRef}
          className="fixed z-20 flex flex-col items-center px-4 transition-all duration-500"
          style={{
            left: '50%',
            top: '4rem',
            transform: 'translateX(-50%)',
            opacity: hideHero ? 0 : 1,
            pointerEvents: hideHero ? 'none' : 'auto',
          }}
        >
          {/* KASHISH Title */}
          <div className="kashish-title mb-6 cursor-pointer text-center">
            <h1 
              className="font-black tracking-tight leading-none"
              style={{ 
                fontFamily: headingFont.style.fontFamily,
                fontSize: 'clamp(4rem, 10vw, 10rem)',
              }}
            >
              <ScrambleText 
                text={"KASHISH"}
                scrambleSpeed={30}
                scrambleWords={['SVNIT', 'COLLEGE', 'FRESHERS', 'FEST']}
                className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] text-center"
              />


            </h1>
          </div>

          {/* 2k25 Text */}
          <div className="mb-6 cursor-pointer flex items-center justify-center mt-4 sm:mt-6">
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
          </div>
          
          {/* Tagline */}
          <div className="max-w-3xl px-4 text-center">
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-light text-white/95 leading-tight drop-shadow-2xl">
              <div>The Ultimate</div>
              <div>Fresher's Experience</div>
              <div>Awaits You</div>
            </div>
          </div>
        </div>

        {/* Single Disco Ball - Fixed position, hides on scroll */}
        <div 
          className="fixed z-20 transition-all duration-500"
          style={{
            left: '50%',
            top: '75vh',
            transform: 'translateX(-50%)',
            opacity: hideHero ? 0 : 1,
          }}
        >
          <img 
            src="/disco.png" 
            alt="Disco ball" 
            className="disco-ball w-20 sm:w-24 md:w-28 lg:w-32 xl:w-40 pointer-events-none"
            style={{
              opacity: 0.85,
              animation: 'discoSwing 3s ease-in-out infinite 0.5s, discoSpin 8s linear infinite',
              filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))',
            }}
          />
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
