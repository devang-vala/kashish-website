"use client";

import { useEffect, useRef } from 'react';

export default function ParallaxOverlay({ image = '/background.png', speed = 0.35, opacity = 0.9, zIndex = 30 }) {
  const elRef = useRef(null);
  const rafRef = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    let ticking = false;

    function onScroll() {
      lastScrollY.current = window.scrollY;
      
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateParallax();
          ticking = false;
        });
        ticking = true;
      }
    }

    function updateParallax() {
      if (!el) return;
      // move element slower than scroll (parallax effect)
      const y = lastScrollY.current * speed;
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    }

    // Add scroll listener
    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Initialize position
    updateParallax();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed]);

  return (
    <div
      aria-hidden="true"
      ref={elRef}
      className="parallax-overlay pointer-events-none"
      style={{
        backgroundImage: `url('${image}')`,
        opacity,
        zIndex,
        transform: 'translate3d(0, 0, 0)',
      }}
    />
  );
}
