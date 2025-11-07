"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Component to render text with mixed fonts
const MixedFontText = ({ text, className = "", style = {} }) => {
  if (!text) return null;

  const segments = [];
  let currentSegment = { text: "", isLetters: /[a-zA-Z]/.test(text[0]) };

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
              : '"Inter", system-ui, sans-serif',
          }}
        >
          {segment.text}
        </span>
      ))}
    </span>
  );
};

function EventSection() {
  const sectionRef = useRef(null);

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen overflow-hidden">
      {/* Main Layout */}
      <div className="relative z-10 flex flex-row max-lg:flex-col w-full min-h-screen overflow-hidden">
        {/* Left: EVENTS title */}
        <div className="flex-none w-full lg:w-1/6 flex items-center justify-center py-8 lg:py-0 overflow-hidden">
          <h1
            className="font-bold whitespace-nowrap lg:rotate-[-90deg]"
            style={{
              transformOrigin: "center",
              fontFamily: "var(--font-myfont)",
              fontSize: "clamp(6rem, 10vw, 20rem)",
              color: "#ffffff",
              WebkitTextFillColor: "#ffffff",
              textFillColor: "#ffffff",
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
            }}
          >
            EVENTS
          </h1>
        </div>

        {/* Right: Event Cards */}
        <div className="flex-grow w-full lg:w-5/6 overflow-hidden">
          {/* Desktop Layout */}
          <div className="hidden lg:flex min-h-[100vh] p-4 gap-1 overflow-hidden">
            {/* Event Card 1 */}
            <div
              className="relative w-full lg:w-2/5 group cursor-pointer transition-all duration-500 ease-out"
              style={{
                aspectRatio: "2/3",
              }}
            >
              {/* Date Label */}
              <div className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg px-6 py-3">
                <p
                  className="text-white text-2xl md:text-3xl font-bold"
                  style={{
                    color: "#ffffff",
                    WebkitTextFillColor: "#ffffff",
                    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.8)",
                  }}
                >
                  8th-Nov-2025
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

              {/* Inner Poster */}
              <div className="absolute top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm group-hover:bg-white/90 transition-all duration-300 overflow-hidden">
                <Image
                  src="/home/mr_miss_kashish4.png"
                  alt="Event poster"
                  fill
                  className="object-cover"
                />
                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                  <h3
                    className="text-4xl md:text-6xl font-bold text-center"
                    style={{
                      color: "#ffffff",
                      WebkitTextFillColor: "#ffffff",
                      textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    <div><MixedFontText text="Mr & Miss" /></div>
                    <div><MixedFontText text="Kashish" /></div>
                  </h3>
                </div>
              </div>
            </div>

            {/* Event Card 2 */}
            <div
              className="relative w-full lg:w-2/5 group cursor-pointer transition-all duration-500 ease-out"
              style={{
                aspectRatio: "2/3",
              }}
            >
              <div className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg px-6 py-3">
                <p
                  className="text-white text-2xl md:text-3xl font-bold"
                  style={{
                    color: "#ffffff",
                    WebkitTextFillColor: "#ffffff",
                    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.8)",
                  }}
                >
                  9th-Nov-2025
                </p>
              </div>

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

              <div className="absolute top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm group-hover:bg-white/90 transition-all duration-300 overflow-hidden">
                <Image
                  src="/home/dancing_nights.png"
                  alt="Event poster"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                  <h3
                    className="text-4xl md:text-6xl font-bold text-center"
                    style={{
                      color: "#ffffff",
                      WebkitTextFillColor: "#ffffff",
                      textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    <div><MixedFontText text="Dancing" /></div>
                    <div><MixedFontText text="Night" /></div>
                  </h3>
                </div>
              </div>
            </div>

            {/* Checkout Vertical Block */}
            <Link
              href="/events"
              className="relative hidden lg:flex flex-none w-full lg:w-1/6 items-center justify-center overflow-hidden"
            >
              <div className="flex items-center justify-center w-full h-full bg-gradient-to-b from-[#150c28]/80 to-[#000]/80 border-l border-white/30 backdrop-blur-md group relative">
                <h1
                  className="font-bold whitespace-nowrap rotate-90"
                  style={{
                    fontFamily: "var(--font-myfont)",
                    fontSize: "clamp(6rem, 10vw, 20rem)",
                    color: "#ffffff",
                    WebkitTextFillColor: "#ffffff",
                    textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  CHECKOUT
                </h1>

                <div className="absolute top-6 right-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-4xl font-extrabold">&gt;</span>
                  <span className="text-[#b8a6ff] text-4xl font-extrabold">&gt;</span>
                  <span className="text-[#6b4fc9] text-4xl font-extrabold">&gt;</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden flex flex-col gap-1.5 p-4 overflow-hidden">
            {/* Event Card 1 */}
            <div
              className="relative w-full group cursor-pointer transition-all duration-500 ease-out"
              style={{ aspectRatio: "2/3" }}
            >
              <div className="absolute top-3 right-3 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-md px-3 py-1.5">
                <p className="text-white text-lg md:text-xl font-semibold">
                  8th-Nov-2025
                </p>
              </div>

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

              <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm overflow-hidden">
                <Image
                  src="/home/mr_miss_kashish4.png"
                  alt="Event poster"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                  <h3
                    className="text-4xl md:text-5xl font-bold text-center"
                    style={{
                      color: "#ffffff",
                      WebkitTextFillColor: "#ffffff",
                      textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    <div><MixedFontText text="Mr & Miss" /></div>
                    <div><MixedFontText text="Kashish" /></div>
                  </h3>
                </div>
              </div>
            </div>

            {/* Event Card 2 */}
            <div
              className="relative w-full group cursor-pointer transition-all duration-500 ease-out"
              style={{ aspectRatio: "2/3" }}
            >
              <div className="absolute top-3 right-3 z-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-md px-3 py-1.5">
                <p className="text-white text-lg md:text-xl font-semibold">
                  9th-Nov-2025
                </p>
              </div>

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

              <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm overflow-hidden">
                <Image
                  src="/home/dancing_nights.png"
                  alt="Event poster"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 py-4 px-4">
                  <h3
                    className="text-4xl md:text-5xl font-bold text-center"
                    style={{
                      color: "#ffffff",
                      WebkitTextFillColor: "#ffffff",
                      textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    <div><MixedFontText text="Dancing" /></div>
                    <div><MixedFontText text="Night" /></div>
                  </h3>
                </div>
              </div>
            </div>

            {/* Mobile Checkout */}
            <div className="relative w-full h-32 flex items-center justify-center border-t-2 border-white/20 rounded-lg group cursor-pointer backdrop-blur-sm bg-gradient-to-r from-[#150c28]/80 to-[#000]/80">
              <Link href="/events" className="flex items-center justify-center gap-3">
                <p
                  className="text-white text-4xl sm:text-5xl font-bold whitespace-nowrap tracking-wide"
                  style={{ fontFamily: "var(--font-myfont)" }}
                >
                  CHECKOUT MORE
                </p>
                <span className="text-[#b8a6ff] text-5xl font-extrabold group-hover:translate-x-2 transition-transform duration-300">
                  &gt;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventSection;
