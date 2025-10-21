'use client';

import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import RotatingDisc from '../../components/about page/Rotatingdisc';
import AboutCoachella from "@/components/about page/AboutCoachella";
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import RotateBetween from '../../components/edil-ozi/textrotatebetween'; // import your rotating component
import Image from 'next/image';

// MixedFontText: same behavior as Footer to avoid watermark/number issues
const MixedFontText = ({ text, className = "", style = {} }) => {
  if (!text) return null;
  const segments = [];
  let currentSegment = { text: '', isLetters: /[a-zA-Z]/.test(text[0] || '') };
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const isLetter = /[a-zA-Z]/.test(char);
    if (isLetter === currentSegment.isLetters) {
      currentSegment.text += char;
    } else {
      segments.push(currentSegment);
      currentSegment = { text: char, isLetters: isLetter };
    }
  }
  segments.push(currentSegment);
  return (
    <span className={className} style={style}>
      {segments.map((segment, idx) => (
        <span
          key={idx}
          style={{
            fontFamily: segment.isLetters
              ? 'var(--font-myfont), monospace'
              : '"Inter", system-ui, sans-serif'
          }}
        >
          {segment.text}
        </span>
      ))}
    </span>
  );
};

// Local font for headings
const headingFont = localFont({
  src: '../fonts/Boldonse-Regular.ttf',
});

// Google font for body
const bodyFont = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function AboutPage() {
  const [titleDone, setTitleDone] = useState(false);

  // Trigger paragraph animation after heading rotation finishes
  useEffect(() => {
    const timer = setTimeout(() => setTitleDone(true), 2000); // 2 seconds, adjust to match RotateBetween duration
    return () => clearTimeout(timer);
  }, []);

  // Add class to body to allow overflow on about page
  useEffect(() => {
    document.body.classList.add('about-page');
    document.documentElement.classList.add('about-page-html');
    return () => {
      document.body.classList.remove('about-page');
      document.documentElement.classList.remove('about-page-html');
    };
  }, []);

  return (
     <>
    <div className="aboutwrapper pb-24 sm:pb-32 md:pb-40">
       <div
        className={`relative flex flex-col min-h-screen items-center justify-center p-4 sm:p-6 md:p-12 text-white overflow-hidden ${bodyFont.className}`}
      >
        {/* Background Image */}
        

        {/* Main Content Section */}
        <section className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 md:gap-16 lg:gap-24 w-full relative z-10 mt-12">
          
          {/* Left Column (Rotating Disc) */}
          <div className="flex-shrink-0 px-2 sm:px-4 md:px-0 mb-6 md:mb-0 w-[200px] xs:w-[220px] sm:w-[260px] md:w-[300px] lg:w-auto mx-auto md:mx-0">
            <RotatingDisc />
          </div>

          {/* Right Column (Text Content) */}
          <div className="flex-1 px-2 sm:px-4 md:px-0 text-center md:text-left mt-6 md:mt-0">
            {/* Rotating Title */}
            <div
  className={`relative inline-block pb-4 text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold leading-tight sm:leading-snug md:leading-normal drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]`}
  style={{
    fontFamily: 'var(--font-myfont), monospace',
    color: '#ffffff',
    WebkitTextFillColor: '#ffffff',
    textFillColor: '#ffffff',
  }}
>
  <div className="absolute -inset-x-10 -inset-y-4 -z-10 pointer-events-none">
    <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,105,180,0.35),transparent_60%)] blur-2xl" />
  </div>
  <RotateBetween
    words={["About Kashish ", "Fresher's Party ", "Let's Celebrate "]}
    className="inline-block"
  />
</div>


            {/* Paragraph */}
            <div className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl text-violet-100/90 leading-relaxed max-w-prose mx-auto md:mx-0">
              <MixedFontText 
                text={"Kashish is the official Freshers' Party of SVNIT — a two-day campus celebration that welcomes the newest batch with music, dance, and unforgettable energy. From high‑octane performances and DJ nights to creative showcases and community moments, Kashish brings the institute together to kickstart the year with vibes you won’t forget."}
              />
            </div>
          </div>
        </section>
      </div>

      <AboutCoachella />
      {/* Spacer to prevent any visual overlap with the footer */}
      <div className="h-52 sm:h-64 md:h-80 lg:h-[0]" />
      </div>
    </>
  );
}
