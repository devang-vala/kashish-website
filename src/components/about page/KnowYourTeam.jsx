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
        <div className="absolute inset-0 text-white rounded-2xl border-2 border-[#3b1a6e] shadow-[0_0_0_3px_#000_inset,0_10px_40px_rgba(124,58,237,0.35)] p-4 flex flex-col [backface-visibility:hidden] bg-gradient-to-b from-[#160d2a] via-[#0f0b1f] to-[#0b0a14]"
             style={{ WebkitBackfaceVisibility: "hidden" }}>
          <div className="relative w-full h-36 sm:h-40 md:h-44 rounded-xl overflow-hidden border-2 border-[#4c1d95] bg-[#120e1f] shadow-[0_10px_30px_rgba(124,58,237,0.25)]">
            <Image src={img} alt={name} fill className="object-cover" />
          </div>
          <div className="mt-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] text-black shadow-[0_4px_20px_rgba(124,58,237,0.45)] border border-[#4c1d95]">{role}</span>
            <h3 className="white-text text-2xl font-extrabold tracking-tight mt-2 text-white drop-shadow-[0_0_10px_rgba(0,0,0,0.25)]">{name}</h3>
            <p className="mt-2 text-sm text-violet-100/90">{short}</p>
            <div className="mt-3 space-y-2 text-[13px] text-violet-100/80">
              <div className="flex items-center gap-2">
                <span className="text-[#f59e0b]">🕒</span>
                <span>3+ yrs experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#f59e0b]">📍</span>
                <span>Based in Campus</span>
              </div>
            </div>

            <button
              type="button"
              className="mt-4 w-full inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#ec4899] to-[#a78bfa] text-white font-semibold text-sm py-3 border border-[#a855f7] shadow-[0_8px_24px_rgba(167,139,250,0.35)]"
              onClick={() => setFlipped((v) => !v)}
            >
              View Profile
            </button>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 text-white rounded-2xl border-2 border-[#3b1a6e] shadow-[0_0_0_3px_#000_inset,0_10px_40px_rgba(124,58,237,0.35)] p-4 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between bg-gradient-to-b from-[#160d2a] via-[#0f0b1f] to-[#0b0a14]"
             style={{ WebkitBackfaceVisibility: "hidden" }}>
          <div>
            <h4 className="text-xl font-black bg-gradient-to-r from-[#a78bfa] to-white bg-clip-text text-transparent">About</h4>
            <p className="mt-2 text-sm leading-relaxed text-violet-100/90">{desc}</p>
          </div>
          <div className="flex items-center gap-3 pt-3">
            <span className="inline-block px-3 py-1 rounded-lg bg-gradient-to-r from-[#22d3ee] to-[#a78bfa] text-black border border-[#4c1d95] shadow-[0_6px_24px_rgba(34,211,238,0.35)] text-xs font-black">Portfolio</span>
            <span className="inline-block px-3 py-1 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#22d3ee] text-black border border-[#4c1d95] shadow-[0_6px_24px_rgba(124,58,237,0.35)] text-xs font-black">LinkedIn</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KnowYourTeam() {
  return (
    <section className="w-full text-white pt-14 md:pt-20 pb-16 md:pb-20 relative z-[60] isolate mt-0 overflow-hidden min-h-[100svh] md:min-h-screen">
      <div className="absolute inset-0 -z-10">
        <Image src="/mountainbg.jpg" alt="Background" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(18,0,40,0.6)] via-[rgba(10,10,20,0.7)] to-[rgba(10,10,10,0.95)]" />
      </div>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="mb-10">
          <h2 className={`${headingFont.className} text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase bg-gradient-to-r from-[#ec4899] to-[#a78bfa] bg-clip-text text-transparent`}>Know Your Team</h2>
          <p className={`${lato.className} mt-3 text-violet-100/90 max-w-2xl`}>Faces behind the vibe. Double-tap (mobile) or double-click (desktop) a card to flip and reveal the details.</p>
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
