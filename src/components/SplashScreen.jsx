"use client";
import { useEffect, useState } from "react";
import "@lottiefiles/lottie-player";

export default function SplashScreen({ onComplete, onSoundToggle }) {
  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    // Detect mobile before rendering loader
    const mobile = window.innerWidth < 468;
    setIsMobile(mobile);
  }, []);

  useEffect(() => {
    if (isMobile === null) return;

    if (onSoundToggle) onSoundToggle(true);

    const player = document.querySelector("#loader-player");

    const handleComplete = () => {
      if (onComplete) onComplete();
    };

    // Lottie emits 'complete' when finished (if not looping)
    player?.addEventListener("complete", handleComplete);

    return () => {
      player?.removeEventListener("complete", handleComplete);
    };
  }, [isMobile, onComplete, onSoundToggle]);

  if (isMobile === null)
    return <div className="fixed inset-0 z-[9999] bg-black"></div>;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden">
  <lottie-player
    id="loader-player"
    key={isMobile ? "mobile" : "desktop"}
    src={isMobile ? "/mobile-loader.json" : "/loader.json"}
    background="transparent"
    speed="1"
    autoplay
    style={{
      width: "100vw",
      height: "auto",
      objectFit: "cover",
    }}
  ></lottie-player>
</div>

  );
}
