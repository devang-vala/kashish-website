'use client';

import { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

export default function SplashScreen({ onComplete, onSoundToggle }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [animationData, setAnimationData] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    // Mark as client-side to prevent hydration mismatch
    setIsClient(true);
    
    // Load the Lottie animation JSON
    fetch('/circle.json')
      .then(response => response.json())
      .then(data => setAnimationData(data))
      .catch(err => console.error('Failed to load animation:', err));

    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Show prompt instead of auto-completing
          setTimeout(() => {
            setShowPrompt(true);
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const handleContinue = () => {
    setIsLoaded(true);
    if (onSoundToggle) onSoundToggle(false); // Default: no sound
    setTimeout(() => {
      onComplete?.();
    }, 800);
  };

  return (
    <div
      className={`fixed inset-0 z-[100000] flex items-center justify-center transition-opacity duration-1000 ${
        isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/splash-video.mp4" type="video/mp4" />
          <source src="/splash-video.webm" type="video/webm" />
          {/* Fallback for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>
        {/* Animated particles - only render on client to avoid hydration issues */}
        {isClient && (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full animate-float-particle"
                style={{
                  width: `${Math.random() * 4 + 2}px`,
                  height: `${Math.random() * 4 + 2}px`,
                  background: `hsl(${280 + i * 20}, 70%, 60%)`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${10 + Math.random() * 20}s`,
                  opacity: 0.6,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Logo/Title with glitch effect */}
        <div className="mb-12 animate-fade-in-up">
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 mb-4 tracking-tight drop-shadow-2xl animate-pulse-slow">
            KASHISH
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/90 font-light tracking-wider animate-fade-in-delayed">
            2025
          </p>
          <div className="mt-4 text-sm sm:text-base text-purple-300/80 animate-fade-in-more-delayed">
            SVNIT Fresher's Party
          </div>
        </div>

        {/* Modern Spinner Loading Animation */}
        {!showPrompt && (
          <div className="flex flex-col items-center justify-center mb-8 animate-fade-in-delayed">
            {/* Spinner with gradient ring */}
            <div className="relative">
              <div className="loader-spinner"></div>
              <div className="loader-spinner-inner"></div>
            </div>
            <div className="mt-6 text-white/70 text-sm font-medium">
              Loading your experience...
            </div>
          </div>
        )}

        {/* Continue Button Prompt */}
        {showPrompt && (
          <div className="mt-8 animate-fade-in-up">
            <button
              onClick={handleContinue}
              className="group relative px-12 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 rounded-full font-bold text-white text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-110 active:scale-95 min-w-[220px]"
            >
              <span className="relative z-10">Continue</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        )}
      </div>

      {/* Styles */}
      <style jsx>{`
        @keyframes ken-burns {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.1);
          }
        }

        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        .animate-ken-burns {
          animation: ken-burns 20s ease-in-out infinite alternate;
        }

        .animate-float-particle {
          animation: float-particle linear infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in-up 1s ease-out 0.3s both;
        }

        .animate-fade-in-more-delayed {
          animation: fade-in-up 1s ease-out 0.6s both;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        /* Modern Spinner Styles */
        .loader-spinner {
          border: 5px solid rgba(255, 255, 255, 0.1);
          border-top: 5px solid #a855f7;
          border-right: 5px solid #ec4899;
          border-bottom: 5px solid #eab308;
          border-radius: 50%;
          width: 70px;
          height: 70px;
          animation: spin 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
          position: relative;
        }

        .loader-spinner-inner {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 3px solid transparent;
          border-top: 3px solid rgba(255, 255, 255, 0.6);
          border-radius: 50%;
          width: 45px;
          height: 45px;
          animation: spin 0.8s linear infinite reverse;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
