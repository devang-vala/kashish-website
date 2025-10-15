// src/components/CursorGlow.jsx
'use client';
import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 w-24 h-24 rounded-full 
                 bg-pink-500/30 blur-3xl animate-pulse z-[9999]"
      style={{
        transform: `translate(${pos.x - 48}px, ${pos.y - 48}px)`,
        transition: 'transform 0.05s linear',
      }}
    />
  );
}
