'use client';
import React, { useEffect, useState, useRef } from 'react';

export default function Typewriter({
  text,
  delayBetweenChars = 60,
  pauseAfterFinish = 1000,
  fadeDuration = 600,
  className = ''
}) {
  const containerRef = useRef();
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timer;
    if (isVisible && currentCharIndex < text.length) {
      timer = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentCharIndex]);
        setCurrentCharIndex((prev) => prev + 1);
      }, delayBetweenChars);
    }
    if (isVisible && currentCharIndex === text.length) {
      timer = setTimeout(() => {
        setIsVisible(false);
      }, pauseAfterFinish);
    }
    if (!isVisible) {
      timer = setTimeout(() => {
        setDisplayedText('');
        setCurrentCharIndex(0);
        setIsVisible(true);
      }, fadeDuration);
    }
    return () => clearTimeout(timer);
  }, [currentCharIndex, isVisible, text, delayBetweenChars, pauseAfterFinish, fadeDuration]);

  return (
    <div
      ref={containerRef}
      className={`flex items-center transition-all duration-300 ${className}`}
      style={{
        minHeight: "3rem", // Ensures the space stays even when invisible
        height: "3rem",
        alignItems: "center",
      }}
    >
      <p
        style={{
          opacity: isVisible ? 1 : 0,
          transition: `opacity ${fadeDuration}ms`,
          width: "100%",
        }}
        className="text-base  sm:text-xl font-mono w-full"
      >
        {displayedText}
        <span className="animate-blink font-bold">|</span>
      </p>
      <style jsx>{`
        .animate-blink {
          animation: blink 1s steps(2, start) infinite;
        }
        @keyframes blink {
          to { visibility: hidden; }
        }
      `}</style>
    </div>
  );
}