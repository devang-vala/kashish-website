'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lato, Boldonse } from "next/font/google";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const boldonse = Boldonse({
  subsets: ["latin"],
  weight: ["400"],
});

export default function AboutCoachella() {
  useEffect(() => {
    document.body.classList.add('bg-fixed', 'bg-cover', 'bg-center');
    return () => {
      document.body.classList.remove('bg-fixed', 'bg-cover', 'bg-center');
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-black text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50 bg-black"
      ></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between w-full px-6 sm:px-10 md:px-16 lg:px-24 py-12 md:py-20 lg:py-24 gap-12 lg:gap-0">
        
        {/* Left Text Section with Animation */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.25, 0.1, 0.25, 1.0],
          }}
          className="w-full lg:w-2/3 text-center lg:text-left"
        >
          <h2
            className={`${boldonse.className} text-6xl font-extrabold tracking-tight uppercase leading-normal`}
          >
            Theme
          </h2>
          <h1
            className={`${boldonse.className} text-[52px] sm:text-[70px] md:text-[90px] lg:text-[110px] font-extrabold uppercase leading-normal mb-8`}
          >
            COACHELLA
          </h1>

          <p
            className={`${lato.className} text-base sm:text-lg md:text-xl leading-relaxed text-justify max-w-3xl mx-auto lg:mx-0`}
          >
            Coachella (officially called the Coachella Valley Music and Arts Festival) is one of the 
            world’s most famous annual music and arts festivals, held in Indio, California. It features 
            performances from global artists across various genres—pop, rock, indie, hip-hop, and 
            electronic—alongside large-scale art installations, fashion showcases, and immersive 
            visual experiences. Coachella represents a vibrant blend of music, creativity, and culture, 
            known for its bohemian aesthetic and youthful energy.
          </p>
        </motion.div>

        {/* Right Image Section */}
        <div className="w-full lg:w-1/3 flex justify-center">
          <img
            src="./about-coachella.jpg"
            alt="VIT Event"
            className="rounded-2xl shadow-2xl w-[80%] sm:w-[70%] md:w-[400px] lg:w-[420px] object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
