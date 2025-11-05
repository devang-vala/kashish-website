'use client';

import React, { useState, useEffect } from 'react';
import EventCard from '@/components/event/eventCard';
import EventModal from '@/components/event/EventModal';
import RegisterTeamModal from '@/components/event/RegisterTeamModal';
import MixedFontText from '@/components/ui/MixedFontText';


function EventsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/get-events');
        if (!response.ok) {
          throw new Error('Failed to fetch events');
        }
        const data = await response.json();
        setEventsData(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = activeCategory === 'all' 
    ? eventsData 
    : eventsData.filter(event => event.category === activeCategory);

  const handleViewDetails = (eventId) => {
    const event = eventsData.find(e => e.eventId === eventId || e.id === eventId);
    if (event) {
      setSelectedEvent(event);
      setIsModalOpen(true);
    }
  };

  const handleRegister = (eventId) => {
    const event = eventsData.find(e => e.eventId === eventId || e.id === eventId);
    if (event) {
      setSelectedEvent(event);
      setIsRegisterModalOpen(true);
    }
  };

  const handleRegisterFromModal = () => {
    setIsModalOpen(false);
    setIsRegisterModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEvent(null), 300);
  };

  const closeRegisterModal = () => {
    setIsRegisterModalOpen(false);
  };

  const handleRegistrationSuccess = () => {
    // Refresh events data after successful registration
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/get-events');
        if (response.ok) {
          const data = await response.json();
          setEventsData(data);
        }
      } catch (err) {
        console.error('Error refreshing events:', err);
      }
    };
    fetchEvents();
  };

  return (
    <div className="min-h-screen relative w-full overflow-x-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 w-full h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dsh447lvk/image/upload/v1760972067/event-bg_z4g5iu.jpg')",
          zIndex: -1
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-full">
        {/* Page Header */}
        <div className="max-w-7xl mx-auto mb-12">
          <h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-center mb-8"
            style={{ 
              fontFamily: 'var(--font-myfont)',
              color: '#ffffff',
              WebkitTextFillColor: '#ffffff',
              textShadow: '0 0 30px rgba(255, 102, 204, 0.6), 0 0 60px rgba(255, 102, 204, 0.4)'
            }}
          >
            EVENTS
          </h1>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="max-w-7xl mx-auto flex justify-center items-center py-20">
            <div className="relative">
              <div
                className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin"
                style={{ borderColor: '#FF66CC transparent transparent transparent' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-12 h-12 border-4 border-b-transparent rounded-full animate-spin"
                  style={{
                    borderColor: 'transparent transparent #FF66CC transparent',
                    animationDirection: 'reverse',
                    animationDuration: '0.8s'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-4xl mx-auto text-center py-20">
            <div 
              className="relative inline-block p-12 border-2 border-red-500/30 rounded-lg backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(26, 10, 46, 0.8) 0%, rgba(15, 5, 21, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)',
              }}
            >
              <p className="text-red-400 text-xl"><MixedFontText Text="loading events: "/><MixedFontText Text={error}/> </p>
            </div>
          </div>
        )}

        {/* Events Grid or Empty State */}
        {!loading && !error && (
          filteredEvents.length > 0 ? (
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.eventId || event.id}
                    event={event}
                    onViewDetails={handleViewDetails}
                    onRegister={handleRegister}
                  />
                ))}
              </div>
            </div>
          ) : (
            // Empty State
            <div className="max-w-4xl mx-auto text-center py-20">
              <div 
                className="relative inline-block p-12 border-2 border-[#FF66CC]/30 rounded-lg backdrop-blur-sm"
                style={{
                  background: 'linear-gradient(135deg, rgba(26, 10, 46, 0.8) 0%, rgba(15, 5, 21, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)',
                }}
              >
                <div className="mb-6">
                  <div className="flex justify-center gap-2 mb-4">
                    <span className="text-6xl">⏳</span>
                  </div>
                  <h2 
                    className="text-5xl md:text-7xl font-bold mb-4"
                    style={{ 
                      fontFamily: 'var(--font-myfont)',
                      color: '#FF66CC',
                      WebkitTextFillColor: '#FF66CC',
                      textShadow: '0 0 20px rgba(255, 102, 204, 0.5)'
                    }}
                  >
                    STAY TUNED
                  </h2>
                  <p 
                    className="text-2xl text-cyan-400 mb-2"
                    style={{ fontFamily: 'var(--font-myfont)' }}
                  >
                    <MixedFontText Text="Amazing events coming soon!"/>
                  </p>
                  <p className="text-gray-400">
                    Check back later for exciting updates
                  </p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#fcc700]"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#FF66CC]"></div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Event Details Modal */}
      <EventModal 
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={closeModal}
        onRegister={handleRegisterFromModal}
      />

      {/* Team Registration Modal */}
      <RegisterTeamModal 
        event={selectedEvent}
        isOpen={isRegisterModalOpen}
        onClose={closeRegisterModal}
        onSuccess={handleRegistrationSuccess}
      />

      {/* Ambient Glow Effects */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-[#FF66CC]/10 rounded-full blur-3xl pointer-events-none translate-x-[-10%] translate-y-[-10%]"></div>
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-[#fcc700]/10 rounded-full blur-3xl pointer-events-none translate-x-[10%] translate-y-[10%]"></div>
    </div>
  );
}

export default EventsPage;