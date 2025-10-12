'use client';

import { useEffect, useRef, useState } from 'react';

export default function SimpleTargetCursor({ 
  spinDuration = 2,
  hideDefaultCursor = true 
}) {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Hide default cursor
    if (hideDefaultCursor) {
      document.body.style.cursor = 'none';
      document.documentElement.style.cursor = 'none';
    }

    const handleMouseMove = (e) => {
      setIsVisible(true);
      
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
      
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px';
        dotRef.current.style.top = e.clientY + 'px';
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      if (hideDefaultCursor) {
        document.body.style.cursor = 'auto';
        document.documentElement.style.cursor = 'auto';
      }
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [hideDefaultCursor]);

  return (
    <>
      {/* Outer spinning ring */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          width: '40px',
          height: '40px',
          border: '2px solid rgba(168, 85, 247, 0.8)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease',
          opacity: isVisible ? 1 : 0,
          mixBlendMode: 'difference',
          animation: `spin ${spinDuration}s linear infinite`,
        }}
      >
        {/* Crosshair lines */}
        <div style={{
          position: 'absolute',
          top: '-10px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '2px',
          height: '8px',
          backgroundColor: 'rgba(168, 85, 247, 0.6)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-10px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '2px',
          height: '8px',
          backgroundColor: 'rgba(168, 85, 247, 0.6)',
        }} />
        <div style={{
          position: 'absolute',
          left: '-10px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '8px',
          height: '2px',
          backgroundColor: 'rgba(168, 85, 247, 0.6)',
        }} />
        <div style={{
          position: 'absolute',
          right: '-10px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '8px',
          height: '2px',
          backgroundColor: 'rgba(168, 85, 247, 0.6)',
        }} />
      </div>

      {/* Center dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          width: '6px',
          height: '6px',
          backgroundColor: 'rgba(168, 85, 247, 1)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          opacity: isVisible ? 1 : 0,
          mixBlendMode: 'difference',
          boxShadow: '0 0 10px rgba(168, 85, 247, 0.8)',
        }}
      />

      <style jsx>{`
        @keyframes spin {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}
