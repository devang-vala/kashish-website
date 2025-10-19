'use client';

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function RotateBetween({ words, className, style = {} }) {

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="relative inline-block min-h-[1em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className={`inline-block ${className}`}
          style={style}
        >
          {words[index]}
        </motion.span>

      </AnimatePresence>
    </div>
  );
}