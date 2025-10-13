'use client';

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Lato } from "next/font/google";
import localFont from 'next/font/local';
import TextRotateBetween from "./edil-ozi/textrotatebetween";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const headingFont = localFont({
  src: '../../app/fonts/Boldonse-Regular.ttf',
});

export default function ZoomParallax({ classes }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  // Increased scale values to fill entire screen without gaps
  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale2 = useTransform(scrollYProgress, [0, 1], [1, 7]);
  const scale3 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 10]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 12]);

  const pictures = [
    { 
      src: "./coachella7.png", 
      scale: scale1, 
      classes: "relative w-[20%] sm:w-[22%] md:w-[25%] h-[20%] sm:h-[22%] md:h-[25%]" 
    },
    { 
      src: "./coachella2.png", 
      scale: scale2, 
      classes: "relative top-[-25%] sm:top-[-28%] md:top-[-30%] left-[3%] sm:left-[4%] md:left-[5%] w-[30%] sm:w-[32%] md:w-[35%] h-[25%] sm:h-[28%] md:h-[30%]" 
    },
    { 
      src: "./coachella3.png", 
      scale: scale3, 
      classes: "relative top-[-24%] sm:top-[-26%] md:top-[-29%] left-[-20%] sm:left-[-22%] md:left-[-25%] w-[18%] sm:w-[19%] md:w-[20%] h-[23%] sm:h-[25%] md:h-[28%]" 
    },
    { 
      src: "./coachella1.png", 
      scale: scale2, 
      classes: "relative left-[22%] sm:left-[25%] md:left-[27.5%] w-[20%] sm:w-[22%] md:w-[25%] h-[20%] sm:h-[22%] md:h-[25%]" 
    },
    { 
      src: "./coachella5.png", 
      scale: scale3, 
      classes: "relative left-[-22%] sm:left-[-25%] md:left-[-27.5%] w-[20%] sm:w-[22%] md:w-[25%] h-[20%] sm:h-[22%] md:h-[25%]" 
    },
    { 
      src: "./coachella6.webp", 
      scale: scale4, 
      classes: "relative top-[22%] sm:top-[25%] md:top-[27.5%] left-[3%] sm:left-[4%] md:left-[5%] w-[18%] sm:w-[19%] md:w-[20%] h-[20%] sm:h-[22%] md:h-[25%]" 
    },
    { 
      src: "./coachella4.png", 
      scale: scale5, 
      classes: "relative top-[18%] sm:top-[20%] md:top-[22.5%] left-[20%] sm:left-[22%] md:left-[25%] w-[12%] sm:w-[13%] md:w-[15%] h-[12%] sm:h-[13%] md:h-[15%]" 
    },
  ];

  return (
    <section ref={container} className={cn("relative h-[150vh] sm:h-[180vh] md:h-[200vh] w-full", classes)}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {pictures.map(({ src, scale, classes }, index) => (
          <motion.div
            key={index}
            style={{ scale }}
            className="absolute top-0 flex h-full w-full items-center justify-center"
          >
            <div className={`bg-zinc-200 dark:bg-zinc-800 ${classes}`}>
              <img
                src={src}
                alt="image of beautiful person"
                className="object-cover h-full w-full"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="h-[100vh] leading-[0]">
        <div className="relative w-full min-h-screen text-white overflow-hidden">
          
          {/* Dark overlay behind content */}
          <div className="absolute inset-0 bg-black/40 z-0"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 gap-8 sm:gap-10 md:gap-12 lg:gap-16 xl:gap-20">
            
            {/* Left Text Section */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.25, 0.1, 0.25, 1.0],
              }}
              className="w-full lg:w-[60%] xl:w-2/3 text-center lg:text-left"
            >
              <div className="mt-2 sm:mt-4 md:mt-6 mb-6 sm:mb-8 md:mb-10">
                <TextRotateBetween
                  words={[
                    "THEME COACHELLA",
                    "MUSIC FESTIVAL",
                    "ART FESTIVAL",
                  ]}
                  className={`${headingFont.className} text-[32px] xs:text-[38px] sm:text-[52px] md:text-[70px] lg:text-[85px] xl:text-[100px] 2xl:text-[110px] font-extrabold uppercase leading-tight sm:leading-normal text-white drop-shadow-xl`}
                />
              </div>

              <p
                className={`${lato.className} drop-shadow-[2px_2px_6px_rgba(0,0,0,0.9)] text-sm xs:text-base sm:text-lg md:text-xl leading-relaxed text-justify lg:text-left max-w-full lg:max-w-2xl xl:max-w-3xl mx-auto lg:mx-0 px-2 sm:px-0`}
              >
                Coachella (officially called the Coachella Valley Music and Arts Festival) is one of the 
                world's most famous annual music and arts festivals, held in Indio, California. It features 
                performances from global artists across various genres—pop, rock, indie, hip-hop, and 
                electronic—alongside large-scale art installations, fashion showcases, and immersive 
                visual experiences. Coachella represents a vibrant blend of music, creativity, and culture, 
                known for its bohemian aesthetic and youthful energy.
              </p>
            </motion.div>

            {/* Right Image Section */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.25, 0.1, 0.25, 1.0],
                delay: 0.2
              }}
              className="w-full lg:w-[40%] xl:w-1/3 flex justify-center lg:justify-end"
            >
              <img
                src="./coachella9.png"
                alt="SVNIT Event"
                className="rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg sm:shadow-xl md:shadow-2xl w-[70%] xs:w-[60%] sm:w-[50%] md:w-[280px] lg:w-[320px] xl:w-[360px] 2xl:w-[420px] object-cover transition-transform duration-300 hover:scale-105"
              />
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}