"use client";
import { useEffect, useRef, useState } from "react";
import { Music } from "lucide-react";

const MusicPlayer = ({ soundEnabled = true }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Only auto-play if sound is enabled
    if (soundEnabled) {
      const handleFirstInteraction = () => {
        audio.play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Silently fail if still blocked
          });
        window.removeEventListener("click", handleFirstInteraction);
        window.removeEventListener("touchstart", handleFirstInteraction);
        window.removeEventListener("keydown", handleFirstInteraction);
      };

      window.addEventListener("click", handleFirstInteraction, { once: true });
      window.addEventListener("touchstart", handleFirstInteraction, { once: true });
      window.addEventListener("keydown", handleFirstInteraction, { once: true });

      return () => {
        window.removeEventListener("click", handleFirstInteraction);
        window.removeEventListener("touchstart", handleFirstInteraction);
        window.removeEventListener("keydown", handleFirstInteraction);
      };
    }
  }, [soundEnabled]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch((error) => {
          console.log("Audio play failed:", error.message);
        });
    }
  };

  return (
    <>
      <audio ref={audioRef} src="./music.mp3" loop />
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
