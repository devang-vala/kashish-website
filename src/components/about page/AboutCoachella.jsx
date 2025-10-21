'use client';

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Lato } from "next/font/google";
import localFont from 'next/font/local';
import TextStaggerReveal from '@/components/edil-ozi/TextStaggerReveal';
import TextRotateBetween from "../edil-ozi/textrotatebetween";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const headingFont = localFont({
  src: '../../app/fonts/Boldonse-Regular.ttf',
});

// MixedFontText: matches Footer/Home behavior (letters use display font, numbers use Inter)
const MixedFontText = ({ text, className = "", style = {} }) => {
  if (!text) return null;
  const segments = [];
  let current = { text: '', isLetters: /[a-zA-Z]/.test(text[0] || '') };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const isLetter = /[a-zA-Z]/.test(ch);
    if (isLetter === current.isLetters) {
      current.text += ch;
    } else {
      segments.push(current);
      current = { text: ch, isLetters: isLetter };
    }
  }
  segments.push(current);
  return (
    <span className={className} style={style}>
      {segments.map((seg, idx) => (
        <span
          key={idx}
          style={{
            fontFamily: seg.isLetters
              ? 'var(--font-myfont), monospace'
              : '"Inter", system-ui, sans-serif',
          }}
        >
          {seg.text}
        </span>
      ))}
    </span>
  );
};

export default function ZoomParallax({ classes }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale2 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale3 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 9]);

  const pictures = [
    { src: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760967099/coachella7_sp6rvi.png", scale: scale1, classes: "relative w-[25%] h-[25%]" },
    { src: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760967067/coachella2_gbf2p9.png", scale: scale2, classes: "relative top-[-30%] left-[5%] w-[35%] h-[30%]" },
    { src: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760967061/coachella3_b2c6um.png", scale: scale3, classes: "relative top-[-29%] left-[-25%] w-[20%] h-[28%]" },
    { src: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760966706/coachella1_mdvxyo.png", scale: scale2, classes: "relative left-[27.5%] w-[25%] h-[25%]" },
    { src: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760966996/coachella5_wntaop.png", scale: scale3, classes: "relative left-[-27.5%] w-[25%] h-[25%]" },
    { src: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760967004/coachella6_jnhq6e.webp", scale: scale4, classes: "relative top-[27.5%] left-[5%] w-[20%] h-[25%]" },
    { src: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760966997/coachella4_ubrhcs.png", scale: scale5, classes: "relative top-[22.5%] left-[25%] w-[15%] h-[15%]" },
  ];

  return (
    <section ref={container} className={cn("relative z-50 h-[200vh] w-full", classes)}>
      {/* Zooming section */}
      <div className="sticky top-0 h-screen overflow-hidden z-40">
        {pictures.map(({ src, scale, classes }, index) => (
          <motion.div
            key={index}
            style={{ scale }}
            className="absolute top-0 flex h-full w-full items-center justify-center"
          >
            <div className={`relative ${classes}`}>
              {/* Background Image */}
              <Image
                src={src}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                alt={`Coachella scene ${index + 1}`}
                className="object-cover h-full w-full"
              />

              {/* 🖤 Dark overlay + slight blur for coachella7 */}
              {src === "https://res.cloudinary.com/dsh447lvk/image/upload/v1760967099/coachella7_sp6rvi.png" && (
                <div
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={{
                    backgroundColor: "rgba(0,0,0,0.5)",
                    backdropFilter: "blur(0.4px) brightness(75%)",
                    WebkitBackdropFilter: "blur(0.4px) brightness(75%)",
                  }}
                />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content Section */}
       {/* Content Section */}
      <div className="min-h-[120vh] sm:min-h-[100vh] md:min-h-screen leading-[0] pb-20 sm:pb-32 md:pb-40 lg:pb-48">
        <div className="relative w-full text-white overflow-hidden px-4 sm:px-6 md:px-8 pt-12 md:pt-20 lg:pt-32">
          <div className="relative z-40 flex flex-col-reverse lg:flex-row items-center justify-between w-full px-2 sm:px-6 md:px-10 lg:px-24 py-12 md:py-20 lg:py-24 gap-12 lg:gap-0">

            {/* Left Text Section */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1.0] }}
              className="w-full lg:w-2/3 text-center lg:text-left coachella-section"
            >
              <div className="relative inline-block mt-2 sm:mt-4 md:mt-6 mb-6 sm:mb-8 md:mb-10">
                <div className="absolute -inset-x-12 -inset-y-4 -z-10 pointer-events-none">
                  <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,105,180,0.35),transparent_60%)] blur-2xl" />
                </div>
                <TextRotateBetween
                  words={[
                    "Theme Coachella",
                    "Music festival",
                    "Art Festival",
                  ]}
                  className={`whitespace-pre-line text-[40px] xs:text-[48px] sm:text-[64px] md:text-[84px] lg:text-[104px] xl:text-[120px] 2xl:text-[132px] font-extrabold uppercase leading-tight sm:leading-normal text-white drop-shadow-xl`}
                  style={{ 
                    fontFamily: 'var(--font-myfont), monospace',
                    color: '#ffffff',
                    WebkitTextFillColor: '#ffffff',
                    textFillColor: '#ffffff',
                  }}
                />
              </div>

              <div className="mx-auto lg:mx-0 mt-2 bg-black/55 lg:bg-transparent backdrop-blur-[1px] lg:backdrop-blur-0 rounded-lg lg:rounded-none p-4 md:p-5 lg:p-0">
                <MixedFontText
                  className={`drop-shadow-[2px_2px_6px_rgba(0,0,0,0.9)] text-base sm:text-lg md:text-xl leading-relaxed text-justify`}
                  text={`Coachella (officially called the Coachella Valley Music and Arts Festival) is one of the world’s most famous annual music and arts festivals, held in Indio, California. It features performances from global artists across various genres—pop, rock, indie, hip-hop, and electronic—alongside large-scale art installations, fashion showcases, and immersive visual experiences. Coachella represents a vibrant blend of music, creativity, and culture, known for its bohemian aesthetic and youthful energy.`}
                />
              </div>
            </motion.div>

            {/* Right Image Section */}
            <div className="w-full lg:w-1/3 flex justify-center">
              <Image
                src="/coachella9.png"
                alt="Coachella"
                width={420}
                height={420}
                className="rounded-2xl shadow-2xl w-[80%] sm:w-[70%] md:w-[400px] lg:w-[420px] object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
