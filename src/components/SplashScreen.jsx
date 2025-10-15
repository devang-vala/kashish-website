"use client";
import { useEffect, useRef, useState } from "react";

export default function SplashScreen({ onComplete, onSoundToggle }) {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect if the device is mobile based on viewport width
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Run once on mount
    window.addEventListener("resize", checkMobile);

    const video = videoRef.current;
    const handleEnd = () => {
      if (onComplete) onComplete();
    };

    if (video) video.addEventListener("ended", handleEnd);
    if (onSoundToggle) onSoundToggle(true);

    return () => {
      window.removeEventListener("resize", checkMobile);
      if (video) video.removeEventListener("ended", handleEnd);
    };
  }, [onComplete, onSoundToggle]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden">
      <video
        ref={videoRef}
        src={isMobile ? "/loader_mobile.mp4" : "/loader.mp4"}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="
          w-auto
          h-full
          object-cover
          md:w-full
          md:h-auto
          transition-all
          duration-700
        "
      />
    </div>
  );
}
