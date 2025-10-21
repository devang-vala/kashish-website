"use client";
import { useEffect, useRef, useState } from "react";

export default function SplashScreen({ onComplete, onSoundToggle }) {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    // Detect mobile before rendering video
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
  }, []);

  useEffect(() => {
    if (isMobile === null) return; // wait until detection is done
    const video = videoRef.current;

    if (onSoundToggle) onSoundToggle(true);

    const handleEnd = () => {
      if (onComplete) onComplete();
    };

    // ✅ Attach event listener only once videoRef is ready
    video?.addEventListener("ended", handleEnd);

    return () => {
      video?.removeEventListener("ended", handleEnd);
    };
  }, [isMobile, onComplete, onSoundToggle]);

  // Wait until we know if mobile or not
  if (isMobile === null)
    return (
      <div className="fixed inset-0 z-[9999] bg-black"></div>
    );

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden">
      <video
        ref={videoRef}
        key={isMobile ? "mobile" : "desktop"}
        src={isMobile ? "/loader_mobile.mp4" : "/loader.mp4"}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover"
        style={{ objectPosition: "center center" }}
        onEnded={onComplete} // 👈 backup to ensure homepage shows
      />
    </div>
  );
}
