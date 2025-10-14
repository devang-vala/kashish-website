'use client';

import { useState } from 'react';
import Image from "next/image";
import { FiMapPin, FiClock } from 'react-icons/fi';
import EventDetailsModal from './EventDetailModal'; // We'll create this next

const DEFAULT_IMG_SRC = "/placeholder-img.jpg"; // A fallback image

export default function EventCard({ event }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const Icon = event.icon; // The icon component passed in the event object

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <div
        onClick={handleOpenModal}
        className="card-container flex flex-col h-full rounded-2xl p-4 transition-all duration-300 ease-in-out cursor-pointer hover:transform hover:-translate-y-2"
        style={{
          border: '3px solid #6b21a8',
          boxShadow: '8px 8px 0px #6b21a8',
          background: '#1f0d36', // Very Dark Purple
        }}
      >
        {/* Image Section */}
        <div
          className="relative w-full aspect-video rounded-lg overflow-hidden mb-4"
          style={{
            border: '3px solid #6b21a8',
          }}
        >
          <Image
            src={event.imgSrc || DEFAULT_IMG_SRC}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        {/* Content Section */}
        <div className="flex flex-col flex-grow text-left">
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

          {/* Spacer to push details to the bottom */}
          <div className="flex-grow"></div>

          {/* Details */}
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

          {/* Button */}
          <button
            onClick={handleOpenModal}
            className="w-full text-center text-sm font-bold px-6 py-3 rounded-lg transition-all duration-200"
            style={{
              background: 'linear-gradient(to right, #a855f7, #ec4899)',
            //   background: `linear-gradient(to right, 
            // rgb(103, 232, 249),  /* from-cyan-300 */
            // rgb(96, 165, 250),   /* via-blue-400 */
            // rgb(168, 85, 247))`  /* to-purple-500 */,
              color: '#ffffff',
              border: '3px solid #6b21a8',
              boxShadow: '4px 4px 0 #6b21a8'

            }}
          >
            View Details & Register
          </button>
        </div>
      </div>

      {/* The Modal */}
      <EventDetailsModal
        event={event}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <style jsx>{`
        .card-container:hover {
          box-shadow: 12px 12px 0px #a855f7; /* Lighter purple on hover */
        }
        button:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0 #6b21a8;
          filter: brightness(1.1);
        }
      `}</style>
    </>
  );
}