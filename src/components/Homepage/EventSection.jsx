"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Component to render text with mixed fonts
const MixedFontText = ({ text, className = "", style = {} }) => {
  if (!text) return null;
  
  const segments = [];
  let currentSegment = { text: '', isLetters: /[a-zA-Z]/.test(text[0]) };
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const isLetter = /[a-zA-Z]/.test(char);
    
    if (isLetter === currentSegment.isLetters) {
      currentSegment.text += char;
    } else {
      segments.push(currentSegment);
      currentSegment = { text: char, isLetters: isLetter };
    }
  }
  segments.push(currentSegment);
  
  return (
    <span className={className} style={style}>
      {segments.map((segment, idx) => (
        <span
          key={idx}
          style={{
            fontFamily: segment.isLetters 
              ? 'var(--font-myfont), monospace' 
              : '"Inter", system-ui, sans-serif'
          }}
        >
          {segment.text}
        </span>
      ))}
    </span>
  );
};

// Animated Label Component
const AnimatedEventLabel = ({ date, venue, isMobile = false }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const labels = [
        { id: 'date', text: `Date : ${date}` },
        { id: 'venue', text: `Venue : ${venue}` }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % labels.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`absolute top-3 right-3 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg overflow-hidden ${isMobile ? 'px-4 py-2' : 'px-6 py-3'}`}>
            <div className="relative">
                {labels.map((label, index) => (
                    <MixedFontText
                        key={label.id}
                        text={label.text}
                        className={`${isMobile ? 'text-base sm:text-lg' : 'text-2xl md:text-3xl'} font-bold whitespace-nowrap transition-all duration-700 ease-in-out ${
                            currentIndex === index
                                ? 'opacity-100 scale-100 rotate-0'
                                : 'opacity-0 absolute top-0 left-0 scale-95 -rotate-2'
                        }`}
                        style={{
                            color: "#ffffff",
                            WebkitTextFillColor: "#ffffff",
                            textShadow: "1px 1px 2px rgba(0, 0, 0, 0.8)",
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

function EventSection() {
    const sectionRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    return (
        <div
            ref={sectionRef}
            className="relative w-full min-h-screen overflow-hidden"
        >
            {/* Content Layer - NO BACKGROUND HERE */}
            <div className="relative z-10 flex flex-row max-lg:flex-col w-full min-h-screen overflow-hidden">
                {/* Event Heading */}
                <div
                    className="flex-none w-[14%] max-lg:w-full flex items-center justify-center py-8 lg:py-0 overflow-hidden"
                    style={{
                        // transform: `translateY(${-headingParallax}px)`,
                        transition: "transform 0.05s ease-out",
                        willChange: "transform",
                    }}
                >
                    <h1
                        className="font-bold whitespace-nowrap lg:rotate-[-90deg]"
                        style={{
                            transformOrigin: "center",
                            fontFamily: "var(--font-myfont)",
                            fontSize: "clamp(6rem, 10vw, 20rem)",
                            color: "#ffffff !important",
                            WebkitTextFillColor: "#ffffff",
                            textFillColor: "#ffffff",
                            textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                        }}
                    >
                        EVENTS
                    </h1>
                </div>

                {/* Events Cards Layout */}
                <div className="flex-grow w-[86%] max-lg:w-full overflow-hidden">
                    {/* Desktop Grid Layout */}
                    <div className="hidden lg:flex h-[105vh] p-4 gap-1 overflow-hidden">
                        {/* Event Card 1 - 40% width */}
                      
                        <div
                            className="relative w-[40%] group cursor-pointer transition-all duration-500 ease-out"
                            style={{
                                // transform: `translateY(${-card1Parallax}px)`,
                                transition: "transform 0.05s ease-out",
                                willChange: "transform",
                                aspectRatio: "2/3", // Standard poster ratio (portrait)
                            }}
                        >
                            {/* Date Label */}
                            <div className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg px-6 py-3">
                                <p
                                    className="text-white text-2xl md:text-3xl font-bold"
                                    style={{
                                        color: "#ffffff",
                                        WebkitTextFillColor: "#ffffff",
                                        textShadow:
                                            "1px 1px 2px rgba(0, 0, 0, 0.8)",
                                    }}
                                >
                                    14th-Nov-2025
                                </p>
                            </div>

                            {/* SVG Outline */}
                            <svg
                                viewBox="0 0 700 400"
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute inset-0 w-full h-full"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M10 390 
                     H690 
                     V10 
                     H150 
                     Q140 10 140 20 
                     V40 
                     H10 
                     Z"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                    className="transition-all duration-300 group-hover:stroke-[#b8a6ff]"
                                />
                            </svg>

                            {/* Inner poster container with aspect ratio */}
                            <div className="absolute top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm group-hover:bg-white/90 transition-all duration-300 overflow-hidden">
                                <Image
                                    src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760971015/mr_miss_kashish4_d2nhtn.png"
                                    alt="Event poster"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="object-cover"
                                />
                                {/* Event Title */}
                                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                                    <h3
                                        className="text-4xl md:text-6xl font-bold text-center"
                                        style={{
                                            color: "#ffffff",
                                            WebkitTextFillColor: "#ffffff",
                                            textShadow:
                                                "2px 2px 4px rgba(0, 0, 0, 0.8)",
                                        }}
                                    >
                                        <div><MixedFontText text="Mr & Miss" /></div>
                                        <div><MixedFontText text="Kashish" /></div>
                                    </h3>
                                </div>
                            </div>
                        </div>
                       

                        {/* Event Card 2 - 40% width */}
                        <div
                            className="relative w-[40%] group cursor-pointer transition-all duration-500 ease-out"
                            style={{
                                // transform: `translateY(${-card1Parallax}px)`,
                                transition: "transform 0.05s ease-out",
                                willChange: "transform",
                                aspectRatio: "2/3", // Standard poster ratio (portrait)
                            }}
                        >
                            {/* Date Label */}
                            <div className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg px-6 py-3">
                                <p
                                    className="text-white text-2xl md:text-3xl font-bold"
                                    style={{
                                        color: "#ffffff",
                                        WebkitTextFillColor: "#ffffff",
                                        textShadow:
                                            "1px 1px 2px rgba(0, 0, 0, 0.8)",
                                    }}
                                >
                                    15th-Nov-2025
                                </p>
                            </div>

                            {/* SVG Outline */}
                            <svg
                                viewBox="0 0 700 400"
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute inset-0 w-full h-full"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M10 390 
                     H690 
                     V10 
                     H150 
                     Q140 10 140 20 
                     V40 
                     H10 
                     Z"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                    className="transition-all duration-300 group-hover:stroke-[#b8a6ff]"
                                />
                            </svg>

                            {/* Inner poster container with aspect ratio */}
                            <div className="absolute top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm group-hover:bg-white/90 transition-all duration-300 overflow-hidden">
                                <Image
                                    src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760971012/dancing_nights_odcbmz.png"
                                    alt="Event poster"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="object-cover"
                                />
                                {/* Event Title */}
                                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                                    <h3
                                        className="text-4xl md:text-6xl font-bold text-center"
                                        style={{
                                            color: "#ffffff",
                                            WebkitTextFillColor: "#ffffff",
                                            textShadow:
                                                "2px 2px 4px rgba(0, 0, 0, 0.8)",
                                        }}
                                    >
                                        <div><MixedFontText text="Dancing" /></div>
                                        <div><MixedFontText text="Night" /></div>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        
                        {/* Checkout More Card - Remaining width */}
                        
                        
                        <Link href="/events"
                            className="relative w-[18%] h-[96%] flex flex-col items-center justify-center border-2 border-white/20 rounded-lg group cursor-pointer backdrop-blur-sm"
                            style={{
                                background:
                                    "linear-gradient(135deg, rgba(26, 10, 46, 0.8) 0%, rgba(15, 5, 21, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)",
                                // transform: `translateY(${-checkoutParallax}px)`,
                                transition: "transform 0.05s ease-out",
                                willChange: "transform",
                            }}
                        >
                            {/* Top Arrows - Appear on Hover */}
                            <div className="absolute top-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-white text-4xl font-extrabold">
                                    &gt;
                                </span>
                                <span className="text-[#b8a6ff] text-4xl font-extrabold">
                                    &gt;
                                </span>
                                <span className="text-[#6b4fc9] text-4xl font-extrabold">
                                    &gt;
                                </span>
                            </div>

                            {/* Text Content - Rotated 90 degrees left */}
                            <div className="rotate-[-90deg]">
                                <p
                                    className="text-white text-7xl font-bold whitespace-nowrap"
                                    style={{ fontFamily: "var(--font-myfont)" }}
                                >
                                    CHECKOUT MORE
                                </p>
                            </div>

                            {/* Bottom Arrows - Appear on Hover */}
                            <div className="absolute bottom-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-white text-4xl font-extrabold">
                                    &gt;
                                </span>
                                <span className="text-[#b8a6ff] text-4xl font-extrabold">
                                    &gt;
                                </span>
                                <span className="text-[#6b4fc9] text-4xl font-extrabold">
                                    &gt;
                                </span>
                            </div>
                        </Link>
                        
                    
                    </div>

                    {/* Mobile Layout */}
                    <div className="lg:hidden flex flex-col gap-1.5 p-4 overflow-hidden">
                        {/* Event Card 1 - Mobile */}
                        <div
                            className="relative w-full group cursor-pointer transition-all duration-500 ease-out"
                            style={{
                                // transform: `translateY(${-card1Parallax}px)`,
                                transition: "transform 0.05s ease-out",
                                willChange: "transform",
                                aspectRatio: "2/3", // Standard poster ratio (portrait)
                            }}
                        >
                            {/* Date Label */}
                            <div className="absolute top-3 right-3 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-md px-3 py-1.5">
                                <p
                                    className="text-white text-lg md:text-xl font-semibold"
                                    style={{
                                        color: "#ffffff",
                                        WebkitTextFillColor: "#ffffff",
                                        textShadow:
                                            "1px 1px 2px rgba(0, 0, 0, 0.8)",
                                    }}
                                >
                                    14th-Nov-2025
                                </p>
                            </div>

                            {/* SVG Outline */}
                            <svg
                                viewBox="0 0 700 400"
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute inset-0 w-full h-full"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M10 390 
                     H690 
                     V10 
                     H150 
                     Q140 10 140 20 
                     V40 
                     H10 
                     Z"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                    className="transition-all duration-300 group-hover:stroke-[#b8a6ff]"
                                />
                            </svg>
                            {/* Inner poster container with aspect ratio */}
                            <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm">
                                <Image
                                    src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760971015/mr_miss_kashish4_d2nhtn.png"
                                    alt="Event poster"
                                    fill
                                    sizes="100vw"
                                    className="object-cover"
                                />
                                {/* Event Title */}
                                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                                    <h3
                                        className="text-4xl md:text-5xl font-bold text-center transition-all duration-300 hover:scale-110 hover:tracking-wider"
                                        style={{
                                            color: "#ffffff",
                                            WebkitTextFillColor: "#ffffff",
                                            textShadow:
                                                "2px 2px 4px rgba(0, 0, 0, 0.8)",
                                        }}
                                    >
                                        <div><MixedFontText text="Mr & Miss" /></div>
                                        <div><MixedFontText text="Kashish" /></div>
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* Event Card 2 - Mobile */}
                        <div
                            className="relative w-full group cursor-pointer transition-all duration-500 ease-out"
                            style={{
                                // transform: `translateY(${-card2Parallax}px)`,
                                transition: "transform 0.05s ease-out",
                                willChange: "transform",
                                aspectRatio: "2/3", // Standard poster ratio (portrait)
                            }}
                        >
                            {/* Date Label */}
                            <div className="absolute top-3 right-3 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-md px-3 py-1.5">
                                <p
                                    className="text-white text-lg md:text-xl font-semibold"
                                    style={{
                                        color: "#ffffff",
                                        WebkitTextFillColor: "#ffffff",
                                        textShadow:
                                            "1px 1px 2px rgba(0, 0, 0, 0.8)",
                                    }}
                                >
                                    15th-Nov-2025
                                </p>
                            </div>

                            {/* SVG Outline */}
                            <svg
                                viewBox="0 0 700 400"
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute inset-0 w-full h-full"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M10 390 
                     H690 
                     V10 
                     H150 
                     Q140 10 140 20 
                     V40 
                     H10 
                     Z"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                    className="transition-all duration-300 group-hover:stroke-[#b8a6ff]"
                                />
                            </svg>
                            {/* Inner poster container with aspect ratio */}
                            <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm group-hover:bg-white/90 transition-all duration-300 overflow-hidden">
                                <Image
                                    src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760971012/dancing_nights_odcbmz.png"
                                    alt="Event poster"
                                    fill
                                    sizes="100vw"
                                    className="object-cover"
                                />
                                {/* Event Title */}
                                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                                    <h3
                                        className="text-4xl md:text-5xl font-bold text-center transition-all duration-300 hover:scale-110 hover:tracking-wider"
                                        style={{
                                            color: "#ffffff",
                                            WebkitTextFillColor: "#ffffff",
                                            textShadow:
                                                "2px 2px 4px rgba(0, 0, 0, 0.8)",
                                        }}
                                    >
                                        <div><MixedFontText text="Dancing" /></div>
                                        <div><MixedFontText text="Night" /></div>
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* Checkout More Card - Mobile Horizontal */}
                        <div
                            className="relative w-full h-32 flex items-center justify-center border-2 border-white/20 rounded-lg group cursor-pointer backdrop-blur-sm"
                            style={{
                                background:
                                    "linear-gradient(135deg, rgba(26, 10, 46, 0.8) 0%, rgba(15, 5, 21, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)",
                                // transform: `translateY(${-checkoutParallax}px)`,
                                transition: "transform 0.05s ease-out",
                                willChange: "transform",
                            }}
                        >
                            {/* Text Content - Horizontal */}
                            <Link href="/events">
                                <p
                                    className="text-white text-4xl font-bold whitespace-nowrap"
                                    style={{ fontFamily: "var(--font-myfont)" }}
                                >
                                    CHECKOUT MORE
                                </p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EventSection;
