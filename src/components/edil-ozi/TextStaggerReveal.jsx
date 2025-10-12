'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

const container = {
  hidden: {
    opacity: 0,
    transition: { staggerChildren: 0.015, staggerDirection: -1 },
  },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.02, staggerDirection: 1, when: 'beforeChildren' },
  },
};

const child = {
  hidden: { opacity: 0, y: 6, filter: 'blur(2px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
};

export default function TextStaggerReveal({ text, className }) {
  const words = text.split(' ');
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2, margin: '0px 0px -10% 0px' });
  return (
    <motion.p
      ref={ref}
      className={cn('text-white/90 leading-relaxed', className)}
      variants={container}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={child} className="inline-block mr-[0.25ch]">
          {w}
        </motion.span>
      ))}
    </motion.p>
  );
}
