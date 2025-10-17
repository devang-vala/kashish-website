'use client';

import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import RotatingDisc from '../../components/about page/Rotatingdisc';
import AboutCoachella from "@/components/about page/AboutCoachella";
import KnowYourTeam from "@/components/about page/KnowYourTeam";
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import RotateBetween from '../../components/edil-ozi/textrotatebetween'; // import your rotating component
import Image from 'next/image';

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

  return (
    <>
       <div
        className={`relative flex flex-col min-h-screen items-center justify-center p-4 sm:p-6 md:p-12 text-white overflow-hidden ${bodyFont.className}`}
      >
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/mountainbg.jpg"
            alt="Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(18,0,40,0.6)] via-[rgba(10,10,20,0.7)] to-[rgba(10,10,10,0.95)]" />
        </div>

        {/* Main Content Section */}
        <section className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 md:gap-16 lg:gap-24 w-full relative z-10">
          
          {/* Left Column (Rotating Disc) */}
          <div className="flex-shrink-0 px-2 sm:px-4 md:px-0 mb-6 md:mb-0">
            <RotatingDisc />
          </div>

          {/* Right Column (Text Content) */}
          <div className="flex-1 px-2 sm:px-4 md:px-0 text-center md:text-left">
            {/* Rotating Title */}
            <div
  className={`pb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold ${headingFont.className} leading-tight sm:leading-snug md:leading-normal text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]`}
>
  <RotateBetween
    words={["About Kashish ", "Fresher's Party ", "Let's Celebrate "]}
    className="inline-block"
  />
</div>


            {/* Paragraph */}
            <div className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl text-violet-100/90 leading-relaxed">
              KalaSangam is a celebration of India's timeless artistry — a fusion
              of colors, stories, and traditions that echo through generations.
              From intricate Madhubani paintings to the graceful rhythms of Kathak,
              we bring every state's cultural essence to life through digital art
              and storytelling. Step into a world where heritage meets modern
              expression, and creativity knows no boundaries.
            </div>
          </div>
        </section>
      </div>

      <AboutCoachella />
      <KnowYourTeam />
    </>
  );
}
