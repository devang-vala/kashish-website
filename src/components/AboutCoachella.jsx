// 'use client';

// import { useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Lato, Boldonse } from "next/font/google";



// export default function AboutCoachella() {
//   useEffect(() => {
//     document.body.classList.add('bg-fixed', 'bg-cover', 'bg-center');
//     return () => {
//       document.body.classList.remove('bg-fixed', 'bg-cover', 'bg-center');
//     };
//   }, []);

//   return (
    
//   );
// }
'use client';

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Lato } from "next/font/google";
import localFont from 'next/font/local';

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const headingFont = localFont({
  src: '../app/fonts/Boldonse-Regular.ttf',
});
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
    {
      src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=40&w=640",
      scale: scale1,
      classes: "relative w-[25%] h-[25%]",
    },
    {
      src: "https://images.unsplash.com/photo-1492288991661-058aa541ff43?q=40&w=640",
      scale: scale2,
      classes: "relative top-[-30%] left-[5%] w-[35%] h-[30%]",
    },
    {
      src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=40&w=640",
      scale: scale3,
      classes: "relative top-[-29%] left-[-25%] w-[20%] h-[28%]",
    },
    {
      src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=40&w=640",
      scale: scale2,
      classes: "relative left-[27.5%] w-[25%] h-[25%]",
    },
    {
      src: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?q=40&w=640",
      scale: scale3,
      classes: "relative left-[-27.5%] w-[25%] h-[25%]",
    },
    {
      src: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=40&w=640",
      scale: scale4,
      classes: "relative top-[27.5%] left-[5%] w-[20%] h-[25%]",
    },
    {
      src: "https://images.unsplash.com/photo-1508186225823-0963cf9ab0de?q=40&w=640",
      scale: scale5,
      classes: "relative top-[22.5%] left-[25%] w-[15%] h-[15%]",
    },
  ];
  
  return (
    <section ref={container} className={cn("relative h-[200vh] w-full", classes)}>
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
                fill
                alt="image of beautiful person"
                className="object-cover"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="h-[100vh] leading-[0]">
        <div className="relative w-full min-h-screen text-white overflow-hidden">
      {/* Background Image with Overlay */}
      {/* <div
        className="absolute inset-0 bg-cover bg-center opacity-50 bg-black"
      ></div> */}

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
            className={`${headingFont.className} text-6xl font-extrabold tracking-tight uppercase leading-normal`}
          >
            Theme
          </h2>
          <h1
            className={`${headingFont.className} text-[52px] sm:text-[70px] md:text-[90px] lg:text-[110px] font-extrabold uppercase leading-normal mb-8`}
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
    </div>
      </div>
      
    </section>
  );
}
