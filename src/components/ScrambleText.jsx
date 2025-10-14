'use client';

import { useState, useEffect, useRef } from 'react';

const ScrambleText = ({ 
  text, 
  scrambleSpeed = 50, 
  className = '',
  style = {},
  scrambleWords = [] // Array of words to scramble through
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);

  const continuousScramble = () => {
    clearInterval(intervalRef.current);
    let currentIndex = 0;
    
    intervalRef.current = setInterval(() => {
      // Cycle through words in order
      const currentWord = scrambleWords[currentIndex];
      currentIndex = (currentIndex + 1) % scrambleWords.length;
      
      // Pad or trim the current word to match original text length
      let scrambledText = currentWord.toUpperCase();
      const originalLength = text.length;
      
      if (scrambledText.length < originalLength) {
        // Pad with spaces
        scrambledText = scrambledText.padEnd(originalLength, ' ');
      } else if (scrambledText.length > originalLength) {
        // Trim to fit
        scrambledText = scrambledText.substring(0, originalLength);
      }
      
      setDisplayText(scrambledText);
    }, scrambleSpeed * 10); // Change word every 300ms (30 * 10)
  };

  const handleMouseEnter = () => {
    setIsScrambling(true);
    continuousScramble();
  };

  const handleMouseLeave = () => {
    setIsScrambling(false);
    clearInterval(intervalRef.current);
    clearTimeout(timeoutRef.current);
    
    // Smoothly return to original text
    timeoutRef.current = setTimeout(() => {
      setDisplayText(text);
    }, 100);
  };

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <span
      className={className}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {displayText}
    </span>
  );
};

export default ScrambleText;
