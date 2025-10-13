'use client';

import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import RotatingDisc from '../../components/about page/Rotatingdisc';
import AboutCoachella from "@/components/about page/AboutCoachella";
import { motion } from 'framer-motion';
import TypingText from '@/components/TypingText';
import { useState } from 'react';
import RotateBetween from "@/components/edil-ozi/textrotatebetween"; // Make sure to import your RotateBetween component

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
  return (
    <>
      <div className={`flex flex-col min-h-screen items-center justify-center p-4 sm:p-6 md:p-12 bg-gray-100 text-black ${bodyFont.className}`}>
        
        {/* Main Content Section */}
        <section className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 md:gap-16 lg:gap-24 w-full">
          
          {/* Left Column (Rotating Disc) */}
          <div className="flex-shrink-0 px-2 sm:px-4 md:px-0 mb-6 md:mb-0">
            <RotatingDisc />
          </div>

          {/* Right Column (Text Content) */}
          <div className="flex-1 px-2 sm:px-4 md:px-0 text-center md:text-left">
            {/* Replace TypingText with RotateBetween */}
            <div className="mb-6 sm:mb-8">
              <RotateBetween
                words={[
                  "ABOUT KASHISH",
                  "FRESHER'S PARTY",
                  "FREEDOM",
                ]}
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-[#134856] ${headingFont.className} leading-tight sm:leading-snug md:leading-normal`}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6, filter: 'blur(3px)' }}
              animate={titleDone ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 6, filter: 'blur(3px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed"
            >
              KalaSangam is a celebration of India's timeless artistry — a fusion
              of colors, stories, and traditions that echo through generations.
              From intricate Madhubani paintings to the graceful rhythms of Kathak,
              we bring every state's cultural essence to life through digital art
              and storytelling. Step into a world where heritage meets modern
              expression, and creativity knows no boundaries.
            </motion.p>
          </div>
        </section>
      </div>
      <AboutCoachella />
    </>
  );
}