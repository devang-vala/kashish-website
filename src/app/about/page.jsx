// src/app/about/page.jsx
'use client';

import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import RotatingDisc from '../../components/Rotatingdisc';
import AboutCoachella from "@/components/AboutCoachella";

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
  return (
    <main className={`flex flex-col min-h-screen items-center justify-center p-8 md:p-12 bg-gray-100 text-black ${bodyFont.className}`}>
      
      {/* Main Content Section */}
      <section className="flex flex-col md:flex-row items-center gap-16 lg:gap-24 w-full max-w-6xl">
        
        {/* Left Column (Rotating Disc) */}
        <div className="flex-shrink-0 md:-ml-16">
          <RotatingDisc />
        </div>

        {/* Right Column (Text Content) */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2 px-4 sm:px-6 md:px-8">
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-[#134856] ${headingFont.className} break-words leading-tight sm:leading-snug md:leading-normal`}
          >
            About Kashish
          </h1>

          <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-lg">
            KalaSangam is a celebration of India’s timeless artistry — a fusion
            of colors, stories, and traditions that echo through generations.
            From intricate Madhubani paintings to the graceful rhythms of Kathak,
            we bring every state’s cultural essence to life through digital art
            and storytelling. Step into a world where heritage meets modern
            expression, and creativity knows no boundaries.
          </p>
        </div>
      </section>

      {/* Additional Section */}
      <AboutCoachella />

    </main>
  );
}
