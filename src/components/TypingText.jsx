'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function TypingText({
  text,
  className,
  speed = 35, // ms per character
  startDelay = 0,
  showCursor = true,
  onDone,
  element: Element = 'h1',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState('');
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    let i = 0;
    let intervalId;
    const start = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(intervalId);
          if (onDone) onDone();
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      if (intervalId) clearInterval(intervalId);
    };
  }, [inView, speed, startDelay, text, onDone]);

  return (
    <Element ref={ref} className={cn('relative inline-block', className)}>
      {/* Invisible placeholder reserves full width to avoid layout/position shift */}
      <span className="invisible">{text}</span>
      {/* Typed overlay */}
      <span className="absolute inset-0">
        {shown}
        {showCursor && (
          <span className="ml-0.5 inline-block w-[0.08em] bg-current animate-pulse" style={{ height: '1em', translateY: '0.1em' }} />
        )}
      </span>
    </Element>
  );
}
