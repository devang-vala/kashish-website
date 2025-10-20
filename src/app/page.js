// app/page.js
'use client';

import { useState } from "react";
import SplashScreen from "@/components/SplashScreen";
import Landing from "@/components/Homepage/Landing";
import ThemeRevealSection from "@/components/Homepage/ThemeRevealSection";
import EventSection from "@/components/Homepage/EventSection";
import CountdownAndStats from "@/components/Homepage/CountdownAndStats";

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => setShowSplash(false);

  return (
    <>
      {showSplash ? (
        <SplashScreen onComplete={handleSplashComplete} />
      ) : (
        <main
          className="min-h-screen w-full overflow-x-hidden transition-opacity duration-700 ease-in-out"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url('/home/home-landing.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 space-y-16 md:space-y-24">
            <section className="w-full max-w-screen overflow-hidden">
              <Landing />
            </section>

            <section className="w-full max-w-7xl mx-auto">
              <ThemeRevealSection />
            </section>

            <section className="w-full max-w-7xl mx-auto">
              <EventSection />
            </section>

            <section className="w-full max-w-6xl mx-auto pb-20 sm:pb-28 md:pb-36">
              <CountdownAndStats />
            </section>
          </div>
        </main>
      )}
    </>
  );
}
