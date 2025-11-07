"use client";
import React, { useState, useRef, useEffect } from "react";
import Grain from "@/components/Glass_effect/Grain";

const FormContainer = ({ children, onSubmit }) => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setCursorPosition({ x, y });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  // Monitor focus state of child inputs
  useEffect(() => {
    const handleFocusIn = () => setIsFocused(true);
    const handleFocusOut = () => setIsFocused(false);

    const container = containerRef.current;
    if (container) {
      container.addEventListener("focusin", handleFocusIn);
      container.addEventListener("focusout", handleFocusOut);
    }

    return () => {
      if (container) {
        container.removeEventListener("focusin", handleFocusIn);
        container.removeEventListener("focusout", handleFocusOut);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-[20px] backdrop-blur-[64px] p-6 sm:p-7 md:p-8 lg:p-10"
      style={{
        background:
          "linear-gradient(120deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.08) 100%)",
        transition: "all 0.3s ease-out",
        WebkitMaskImage:
          "linear-gradient(rgb(0 0 0 / 100%), rgb(0 0 0 / 30%))",
        maskImage: "linear-gradient(rgb(0 0 0 / 100%), rgb(0 0 0 / 30%))",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Form content */}
      <form className="relative z-10" onSubmit={onSubmit}>
        {children}
      </form>

      {/* Accent Effect - Top glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          borderRadius: "20px",
          background:
            "radial-gradient(30% 60px circle at center -200px, rgba(255, 255, 255, 1) 0%, transparent 100%)",
          opacity: 0.15,
        }}
      />

      {/* Spotlight Effect - follows cursor */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          borderRadius: "20px",
          background: `radial-gradient(30% 60% at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(255, 255, 255, 0.25) 0%, transparent 100%)`,
          opacity: isHovered || isFocused ? 0.5 : 0,
        }}
      />

      {/* Border Effect */}
      <div
        className="absolute inset-0 pointer-events-none border-2 border-transparent"
        style={{
          borderRadius: "20px",
          background:
            "linear-gradient(rgb(255 255 255 / 0%), rgb(255 255 255 / 0%)) padding-box, linear-gradient(120deg, rgb(255 255 255 / 0%), rgb(255 255 255 / 20%)) border-box",
          WebkitMask:
            "linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)",
          WebkitMaskComposite: "exclude",
          mask: "linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)",
          maskComposite: "exclude",
        }}
      />

      {/* Border Highlight - follows cursor */}
      <div
        className="absolute inset-0 pointer-events-none border-2 border-transparent transition-opacity duration-300"
        style={{
          borderRadius: "20px",
          background: `radial-gradient(600px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgb(255 255 255 / 70%) 0%, transparent 100%) padding-box,
                      radial-gradient(600px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgb(255 255 255 / 70%) 0%, transparent 100%) border-box`,
          WebkitMask:
            "linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)",
          WebkitMaskComposite: "exclude",
          mask: "linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)",
          maskComposite: "exclude",
          opacity: isHovered || isFocused ? 0.5 : 0,
        }}
      />

      {/* Grain Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.13]">
        <Grain baseFrequency="7" numOctaves={3} />
      </div>
    </div>
  );
};

export default FormContainer;
