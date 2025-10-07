"use client";
import Image from "next/image";
import "../styles/wave.css";

const WaveAnimation = () => {
  return (
    <div className="waves-container">
      <div className="beach-image-wrapper">
        <Image
          src="/beach-shore.png"
          alt="Beach Shore"
          width={800}
          height={600}
          priority
          className="beach-shore-img"
        />
        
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