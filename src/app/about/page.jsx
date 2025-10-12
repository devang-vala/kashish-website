// src/app/about/page.jsx

import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import RotatingDisc from '../../components/Rotatingdisc';
import AboutCoachella from "@/components/AboutCoachella";

// Configure Boldonse using the exact filename
const headingFont = localFont({
  // This path now matches your downloaded file
  src: '../fonts/Boldonse-Regular.ttf', 
});

// Configure Lato from Google Fonts
const bodyFont = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
});


export default function AboutPage() {
  return (
    <>
    <section className={`flex min-h-screen items-center justify-center p-8 md:p-12 bg-gray-100 text-black ${bodyFont.className}`}>
      <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Column */}
        <div className="flex-shrink-0 -ml-38">
          <RotatingDisc />
        </div>

       {/* Right Column */}
<div className="flex flex-col max-w-lg">
  {/* Apply the Boldonse font to the heading */}
  <h1 className={`text-6xl ${headingFont.className}`}>
    About Kashish
  </h1>
  
  {/* This paragraph now has more space above it and larger text */}
  <p className="mt-8 text-2xl text-gray-700 leading-relaxed"> {/* <-- CHANGED HERE */}
    KalaSangam is a celebration of India’s timeless artistry — a fusion of colors, stories, and traditions that echo through generations. From intricate Madhubani paintings to the graceful rhythms of Kathak, we bring every state’s cultural essence to life through digital art and storytelling. Step into a world where heritage meets modern expression, and creativity knows no boundaries.
  </p>
</div>

      </div>


    </section>
           <AboutCoachella/>
    </>
  );
}