"use client";

import React from "react";
import Image from "next/image";
import MixedFontText from "@/components/ui/MixedFontText";

// Maintenance Page
export default function MaintenancePage() {
  return (
    <main
      className="relative flex items-center justify-center h-screen w-full bg-black overflow-hidden"
      style={{ fontFamily: "var(--font-myfont)" }}
    >
      {/* Background Image */}
      <Image
        src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760971018/home-landing_u2o1qt.jpg"
        alt="Maintenance Background"
        fill
        priority
        className="object-cover opacity-40"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Centered Content */}
      <div className="relative z-10 text-center px-4">
        <h1
          className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          style={{
            fontFamily: "var(--font-myfont)",
            WebkitTextFillColor: "#fff",
            textShadow: "2px 2px 10px rgba(0,0,0,0.6)",
          }}
        >
          <MixedFontText text="🚧 Under Maintenance 🚧" />
        </h1>

        <p
          className="text-lg md:text-2xl mt-6 text-gray-300 font-semibold"
          style={{
            fontFamily: "var(--font-myfont)",
            WebkitTextFillColor: "#ccc",
          }}
        >
          <MixedFontText text="We’ll be back soon. Thank you for your patience!" />
        </p>
      </div>
    </main>
  );
}
