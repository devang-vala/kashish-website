"use client";

import GlitchText from "@/components/GlitchText";
import BlurText from "@/components/BlurText";
import SplitText from "@/components/SplitText";
import WaveAnimation from "@/components/WaveAnimation";
import { useEffect } from 'react';
import "@/styles/wave.css";

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

export default function Home() {
  useEffect(() => {
    document.body.classList.add('bg-fixed', 'bg-cover', 'bg-center');
    return () => {
      document.body.classList.remove('bg-fixed', 'bg-cover', 'bg-center');
    };
  }, []);

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: "url('/background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay to darken the background image if needed */}
      <div className="absolute inset-0 bg-black/30 z-0"></div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center z-10">
        {/* Text above */}
        <BlurText
          text="The Unforgettable Fresher's Party is"
          delay={250}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-2xl mb-5 text-white"
        />
        <SplitText
  text="Coming Soon..."
  className="text-8xl font-bold text-center text-white p-7 mb-5"
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
  showCapImage={true}
  capImagePath="/cap.png"
  capDelay={0.1}        // Delay before cap appears (in seconds)
  capDuration={1.2}     // Duration of cap animation (in seconds)
  capSize={100}         // Size of cap image in pixels
  capTop={-50}          // Position from top (negative = above text)
  capLeft={0}           // Position from left in pixels
  capTranslateX={-15}
/>
        <BlurText
          text="Stay tuned for more updates"
          delay={250}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-2xl mb-8 text-white"
        />

        {/* Text below */}

      </div>

      {/* Wave animation at bottom */}
      <div className="z-10">
        <WaveAnimation />
      </div>
    </main>
  );
}