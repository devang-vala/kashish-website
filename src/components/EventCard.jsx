'use client';

import { useState, useRef } from 'react';
import Image from "next/image";
import { FiMapPin, FiClock } from 'react-icons/fi';
import EventDetailsModal from './EventDetailModal';

const DEFAULT_IMG_SRC = "/placeholder-img.jpg"; // Fallback image (put inside /public folder)

export default function EventCard({ event }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const Icon = event.icon;

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePosition({ x, y });
    }
  };

  return (
    <>
      <div
        ref={cardRef}
        onClick={handleOpenModal}
        onMouseMove={handleMouseMove}
        className="card-container group relative flex flex-col h-full rounded-2xl p-4 transition-all duration-300 ease-in-out cursor-pointer overflow-hidden"
        style={{
          '--mouse-x': `${mousePosition.x}px`,
          '--mouse-y': `${mousePosition.y}px`,
        }}
      >
        {/* 🖼️ Image Section */}
        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4 border border-white/10">
          <Image
            // ✅ Supports both `event.image` and old `event.imgSrc` keys
            src={event.image || event.imgSrc || DEFAULT_IMG_SRC}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        {/* 📄 Content Section */}
        <div className="flex flex-col flex-grow text-left z-10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase font-bold text-pink-400 border border-pink-400 px-3 py-1 rounded-full bg-pink-400/10">
              {event.category}
            </span>
            {Icon && <Icon className="w-8 h-8 text-pink-400" />}
          </div>

          <h3 className="text-2xl font-extrabold tracking-tight text-white mb-2">
            {event.title}
          </h3>

          <p className="text-white/70 text-sm mb-4">
            {event.brief}
          </p>

          <div className="flex-grow"></div>

          <div className="space-y-1 text-sm text-white/80 mb-4">
            <div className="flex items-center">
              <FiClock className="w-4 h-4 mr-2 text-yellow-400" />
              <span>{event.date} at {event.time}</span>
            </div>
            <div className="flex items-center">
              <FiMapPin className="w-4 h-4 mr-2 text-yellow-400" />
              <span>{event.venue} ({event.day})</span>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal();
            }}
            className="register-button w-full text-center text-sm font-bold px-6 py-3 rounded-lg transition-all duration-300"
          >
            View Details & Register
          </button>
        </div>
      </div>

      {/* 🪟 Modal */}
      <EventDetailsModal
        event={event}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* ✨ Glow & Hover Styles */}
      <style jsx>{`
        .card-container {
          background: rgba(28, 15, 48, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }

        .card-container::before {
          content: '';
          position: absolute;
          left: var(--mouse-x);
          top: var(--mouse-y);
          width: 150px;
          height: 150px;
          background: radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(168, 85, 247, 0) 70%);
          transform: translate(-50%, -50%);
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
          pointer-events: none;
          z-index: 0;
        }

        .card-container:hover::before {
          opacity: 1;
        }
        
        .card-container:hover {
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 25px rgba(168, 85, 247, 0.3);
        }

        .register-button {
           background: linear-gradient(to right, #a855f7, #ec4899);
           border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .register-button:hover {
            transform: scale(1.03);
            filter: brightness(1.1);
        }
      `}</style>
    </>
  );
}
