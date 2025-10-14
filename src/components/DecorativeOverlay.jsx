"use client";

export default function DecorativeOverlay({ image = '/mountainbg.jpg', opacity = 0.18, zIndex = 10 }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{
        backgroundImage: `url('${image}')`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center bottom',
        backgroundSize: 'cover',
        opacity,
        mixBlendMode: 'normal',
        zIndex,
      }}
    />
  );
}
