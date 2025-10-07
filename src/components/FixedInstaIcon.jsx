"use client";
import Image from "next/image";
import "../styles/fixed-insta.css";

const FixedInstaIcon = () => {
  return (
    <a
      href="https://www.instagram.com/kashish.svnit/#"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed-insta-icon"
      aria-label="Visit our Instagram"
    >
      <Image
        src="/instagram.svg"
        alt="Instagram"
        width={60}
        height={60}
        className="fixed-insta-img"
      />
    </a>
  );
};

export default FixedInstaIcon;