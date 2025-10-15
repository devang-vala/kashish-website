"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Lato } from "next/font/google";
import localFont from "next/font/local";

const lato = Lato({ subsets: ["latin"], weight: ["400", "700", "900"] });
const headingFont = localFont({ src: "../../app/fonts/Boldonse-Regular.ttf" });

const members = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Design Lead",
    img: "/coachella1.png",
    short: "Design + Art Direction",
    desc:
      "Crafts bold visuals and layouts. Obsessed with grids, textures, and brutal edges.",
  },
  {
    id: 2,
    name: "Ishita Verma",
    role: "Content Strategist",
    img: "/coachella5.png",
    short: "Words + Narrative",
    desc:
      "Shapes the story. Ensures every line hits hard and stays on-theme.",
  },
  {
    id: 3,
    name: "Rohan Gupta",
    role: "Frontend Engineer",
    img: "/coachella3.png",
    short: "Code + Interactions",
    desc:
      "Builds slick interactions with solid performance. Flips, snaps, and scales.",
  },
];

function TeamCard({ name, role, img, short, desc }) {
  const [flipped, setFlipped] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [lastTap, setLastTap] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const touch = matchMedia && matchMedia("(hover: none)").matches;
      setIsTouch(touch || "ontouchstart" in window);
    }
  }, []);

  const handleDoubleClick = () => {
    setFlipped((v) => !v);
  };
  const handleTouchEnd = () => {
    if (!isTouch) return;
    const now = Date.now();
    const delta = now - lastTap;
    if (delta > 0 && delta < 350) {
      setFlipped((v) => !v);
      setLastTap(0);
    } else {
      setLastTap(now);
    }
  };
  return (
    <div
      className="[perspective:1200px] cursor-pointer select-none"
      onDoubleClick={handleDoubleClick}
      onTouchEnd={handleTouchEnd}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setFlipped((v) => !v);
      }}
      style={{ touchAction: "manipulation" }}
    >
      <div
        className="relative h-[300px] sm:h-[340px] md:h-[380px] w-full [transform-style:preserve-3d] transition-transform duration-500 transform-gpu will-change-transform"
        style={{
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          WebkitTransformStyle: "preserve-3d",
        }}
      >
        {/* Front */}
        <div className="absolute inset-0 bg-[#0B0B0B] text-white rounded-2xl border-4 border-black shadow-[10px_10px_0_#fff,0_0_0_4px_#000_inset] p-4 flex flex-col [backface-visibility:hidden]"
             style={{ WebkitBackfaceVisibility: "hidden" }}>
          <div className="relative w-full h-36 sm:h-40 md:h-44 rounded-xl overflow-hidden border-4 border-black bg-[#111] shadow-[6px_6px_0_#000]">
            <Image src={img} alt={name} fill className="object-cover" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold tracking-tight">{name}</h3>
            <p className="text-sm uppercase opacity-80">{role}</p>
            <p className="mt-2 text-sm text-gray-300">{short}</p>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 bg-[#111111] text-white rounded-2xl border-4 border-black shadow-[10px_10px_0_#fff,0_0_0_4px_#000_inset] p-4 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between"
             style={{ WebkitBackfaceVisibility: "hidden" }}>
          <div>
            <h4 className="text-xl font-black">About</h4>
            <p className="mt-2 text-sm leading-relaxed text-gray-200">{desc}</p>
          </div>
          <div className="flex items-center gap-3 pt-3">
            <span className="inline-block px-3 py-1 rounded-lg bg-white text-black border-2 border-black shadow-[4px_4px_0_#000] text-xs font-bold">Portfolio</span>
            <span className="inline-block px-3 py-1 rounded-lg bg-white text-black border-2 border-black shadow-[4px_4px_0_#000] text-xs font-bold">LinkedIn</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KnowYourTeam() {
  return (
    <section className="w-full bg-[#0A0A0A] text-white pt-14 md:pt-20 pb-16 md:pb-20 relative z-[60] isolate -mt-6 sm:-mt-8 md:-mt-10 lg:-mt-12">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="mb-10">
          <h2 className={`${headingFont.className} text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase`}>Know Your Team</h2>
          <p className={`${lato.className} mt-3 text-gray-300 max-w-2xl`}>Faces behind the vibe. Double-tap (mobile) or double-click (desktop) a card to flip and reveal the details.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((m) => (
            <TeamCard key={m.id} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
