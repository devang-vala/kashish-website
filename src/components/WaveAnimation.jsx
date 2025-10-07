"use client";
import { useEffect } from "react";
import Image from "next/image";
import "../styles/wave.css";

const WaveAnimation = () => {
  useEffect(() => {
    const boat = document.querySelector(".boat");
    let y = 0;
    let direction = 1;

    const animateBoat = () => {
      y += 0.3 * direction;
      if (y > 12 || y < -12) direction *= -1;
      boat.style.transform = `translate(-50%, ${y}px)`;
      requestAnimationFrame(animateBoat);
    };
    animateBoat();
  }, []);

  return (
    <div className="waves-container">
      <div className="boat-wrapper">
        <div className="boat">
          <Image
            src="/boat.png"
            alt="Boat"
            width={200}
            height={200}
            priority
            className="boat-img"
          />
          <a
            href="https://www.instagram.com/kashish.svnit/#"
            target="_blank"
            rel="noopener noreferrer"
            className="insta-icon"
          >
            <Image
              src="/instagram.png"
              alt="Instagram"
              width={28}
              height={28}
              className="insta-img"
            />
          </a>
        </div>
      </div>

      <svg
        className="waves"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        viewBox="0 24 150 28"
        preserveAspectRatio="none"
        shapeRendering="auto"
      >
        <defs>
          <path
            id="gentle-wave"
            d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"
          />
        </defs>
        <g className="parallax">
          <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(0, 100, 200, 0.7)" />
          <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(0, 120, 180, 0.5)" />
          <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(0, 150, 220, 0.3)" />
          <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(0, 180, 255, 1)" />
        </g>
      </svg>
    </div>
  );
};

export default WaveAnimation;
