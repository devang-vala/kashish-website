'use client';

import { useEffect } from 'react';
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import WaveAnimation from "@/components/WaveAnimation";
import Typewriter from "@/components/TypeWriter";
import MusicPlayer from '@/components/MusicPlayer';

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
      <div className="absolute inset-0 bg-black/45 z-0"></div>
      <div className="flex-1 flex flex-col items-center justify-center z-10">
        <BlurText
          text="The Unforgettable Fresher's Party is"
          delay={250}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-2xl mb-5 text-white hero-title"
        />
        <SplitText
          text="Coming Soon..."
          className="text-8xl font-bold text-center text-white p-7 mb-5 section-heading"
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
          capDelay={0.1}
          capDuration={1.2}
          capSize={100}
          capTop={-50}
          capLeft={0}
          capTranslateX={-15}
        />

        <Typewriter
          text="stay tuned for more updates..."
          delayBetweenChars={60}
          pauseAfterFinish={1200}
          fadeDuration={600}
          className="text-2xl text-white mb-8 hero-title"
        />

      </div>
      <div className="z-10 ">
        <WaveAnimation />
      </div>
      <MusicPlayer/>
    </main>
  );
}