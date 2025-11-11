'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import MixedFontText from '../ui/MixedFontText';

// Format date helper
const formatDate = (dateString) => {
  if (!dateString) return 'TBA';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

function EventModal({ event, isOpen, onClose, onRegister }) {
  // Handle escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !event) return null;

  const handleRegisterClick = () => {
    if (onRegister) {
      onRegister();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overflow-x-hidden bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30] border border-[#FF66CCF2]/30 rounded-2xl shadow-2xl shadow-[#FF66CCF2]/20 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: 'fadeIn 0.3s ease-out'
        }}
      >
        {/* Decorative corners */}
        <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#C084FC]"></div>
        <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[#FF66CC]"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black/50 border border-[#FF66CCF2]/50 rounded-full hover:bg-[#FF66CCF2]/20 hover:border-[#FF66CCF2] transition-all duration-300 group"
          aria-label="Close modal"
        >
          <svg 
            className="w-6 h-6 text-[#FF66CCF2] group-hover:rotate-90 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Content */}
        <div className="p-6 sm:p-8">
          {/* Event Image */}
          <div className="relative w-full h-64 sm:h-80 rounded-lg overflow-hidden border-2 border-[#FF66CCF2]/30 mb-6">
            <Image 
              src={event.eventThumbnail} 
              alt={event.eventName}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>

          {/* Event Title */}
          <h2 
            className="text-4xl sm:text-5xl font-bold mb-6 text-center"
            style={{ 
              fontFamily: 'var(--font-myfont)',
              color: '#C084FC',
              
            }}
          >
            <MixedFontText text={event.eventName} />
          </h2>

          {/* Quick Info Bar */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-6 text-lg" style={{ fontFamily: 'var(--font-myfont)' }}>
              <div className="flex items-center gap-2">
                <span className="text-xl leading-none inline-flex items-center align-middle">📅</span>
                <span className="text-gray-400 leading-none inline-flex items-center align-middle text-base sm:text-lg">EVENT:</span>
                <span className="text-[#FF66CCF2] font-semibold leading-none inline-flex items-center align-middle text-base sm:text-lg">
                  <MixedFontText text={formatDate(event.eventDate)} />
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl leading-none inline-flex items-center align-middle">⏰</span>
                <span className="text-gray-400 leading-none inline-flex items-center align-middle text-base sm:text-lg">DEADLINE:</span>
                <span className="text-[#FF66CCF2] font-semibold leading-none inline-flex items-center align-middle text-base sm:text-lg">
                  <MixedFontText text={formatDate(event.deadline)} />  
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl leading-none inline-flex items-center align-middle">👥</span>
                <span className="text-gray-400 leading-none inline-flex items-center align-middle text-base sm:text-lg">TEAM SIZE:</span>
                <span className="text-[#FF66CCF2] font-semibold leading-none inline-flex items-center align-middle text-base sm:text-lg">
                  <MixedFontText text={`${event.maxMembers}`} />
                </span>
              </div>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#FF66CCF2]/30"></div>
            </div>
            <div className="relative flex justify-center">
              <span 
                className="px-4 bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30] text-[#FF66CCF2] text-sm uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-myfont)' }}
              >
                Description
              </span>
            </div>
          </div>

          {/* Event Description */}
          <div className="bg-black/40 border border-[#FF66CCF2]/20 rounded-lg p-6 mb-6">
            <p className="text-gray-300 leading-relaxed text-center">
              {event.eventDesc}
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={handleRegisterClick}
            className="relative w-full bg-[#C084FC] text-black font-bold py-4 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-[#C084FC] hover:shadow-lg hover:shadow-[#C084FC]/50 group overflow-hidden"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)',
              fontFamily: 'var(--font-myfont)'
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>Register Now</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-[#C084FC] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </button>

          <p className="mt-4 text-center text-gray-400 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
            Press ESC or click outside to close
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

export default EventModal;
