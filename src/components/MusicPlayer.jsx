"use client";
import { useEffect, useRef, useState } from "react";
import { Music } from "lucide-react";

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Try to autoplay on page load
    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Autoplay blocked
        console.log("Autoplay blocked by browser. Waiting for user interaction...");
      });

    // Fallback: auto-play on first interaction
    const handleFirstInteraction = () => {
      audio.play().then(() => setIsPlaying(true));
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("touchstart", handleFirstInteraction);
    window.addEventListener("scroll", handleFirstInteraction);

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music.mp3" loop />
      <button
        onClick={togglePlay}
        className="fixed bottom-5 right-5 z-20 bg-white/30 hover:bg-white/50 rounded-full p-3 shadow-lg backdrop-blur-md"
        title={isPlaying ? "Pause Music" : "Play Music"}
      >
        <Music size={28} color={isPlaying ? "#1DB954" : "#ffffff"} />
      </button>
    </>
  );
};

export default MusicPlayer;
