"use client";

import { useState } from "react";
import SplashScreen from "@/components/SplashScreen";
import EventSection from "@/components/homepage_temp/EventSection";

import Landing from "@/components/Homepage/Landing";
import ThemeRevealSection from "@/components/Homepage/ThemeRevealSection";
import CountdownAndStats from "@/components/Homepage/CountdownAndStats";
import Sponsors from "@/components/Homepage/Sponsors";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <>
      {showSplash ? (
        <SplashScreen onComplete={handleSplashComplete} />
      ) : (
        <div
          className={`min-h-screen transition-opacity duration-700 ${
            showSplash ? "opacity-0" : "opacity-100"
          }`}
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('/home/home-landing.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
          }}
        >
          <Landing />
          <ThemeRevealSection />
          <EventSection /> // aa homepage thi aave che nhi k Homepage, Welcome to dev's of kashish website
          <CountdownAndStats />
          <Sponsors />
        </div>
      )}
    </>
  );
}