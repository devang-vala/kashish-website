// src/components/EventGrid.jsx
'use client';

import { useState, useMemo } from 'react';
import EventCard from './EventCard';
import { FiMusic, FiMic, FiCode, FiFeather, FiCalendar, FiSun } from 'react-icons/fi'; 

// Placeholder data for events
const ALL_EVENTS = [
  {
    id: 1,
    title: 'Rhythm Rumble',
    category: 'Music',
    day: 'Day 1',
    icon: FiMusic,
    brief: 'Clash of bands and solo performers. Bring your best.',
    date: '10 Nov',
    time: '18:00',
    venue: 'Main Stage',
    description: 'A comprehensive musical competition featuring various genres. Prizes for the top three acts. Contact: John Doe (9876543210).',
    prize: '₹20,000 + Merch',
    coordinator: 'John Doe',
    contact: '9876543210',
    image: '/coachella3.png',
  },
  {
    id: 2,
    title: 'Code Blitz',
    category: 'Tech',
    day: 'Day 2',
    icon: FiCode,
    brief: '24-hour hackathon. Build the future, win big.',
    date: '11 Nov',
    time: '09:00',
    venue: 'Auditorium Hall',
    description: 'A fast-paced coding competition where teams develop innovative solutions. Rules include strict time limits and theme-based development. Contact: Jane Smith (9998887776).',
    prize: '₹30,000 + Internship Opps',
    coordinator: 'Jane Smith',
    contact: '9998887776',
    image: '/coachella2.png',
  },
  {
    id: 3,
    title: 'Street Cypher',
    category: 'Dance',
    day: 'Day 2',
    icon: FiMic,
    brief: 'Open-style dance battle. Show off your moves.',
    date: '11 Nov',
    time: '16:00',
    venue: 'Open Ground',
    description: 'A high-energy, open-style dance battle. Judges will score based on originality, technique, and musicality. Contact: Mike Ross (9000111222).',
    prize: 'Trophy + ₹15,000',
    coordinator: 'Mike Ross',
    contact: '9000111222',
    image: '/coachella1.png',
  },
  {
    id: 4,
    title: 'Canvas King',
    category: 'Art',
    day: 'Day 1',
    icon: FiFeather,
    brief: 'Live painting competition. Express your creativity.',
    date: '10 Nov',
    time: '14:00',
    venue: 'Art Block',
    description: 'Participants will create a painting based on a surprise theme announced at the start. All materials provided. Contact: Rachel Green (9900990099).',
    prize: 'Art Kit + ₹10,000',
    coordinator: 'Rachel Green',
    contact: '9900990099',
    image: '/coachella4.png',
  },
  {
    id: 5,
    title: 'Sunriser Summit',
    category: 'Tech',
    day: 'Day 1',
    icon: FiSun,
    brief: 'A technical paper presentation on emerging tech.',
    date: '12 Nov',
    time: '10:00',
    venue: 'Seminar Hall',
    description: 'Present your research on AI, Blockchain, or Sustainable Tech. Best presentations win. Contact: Donna Paulsen (9112233445).',
    prize: 'Certificate + ₹12,000',
    coordinator: 'Donna Paulsen',
    contact: '9112233445',
    image: '/coachella5.png',
  },
  // Add more events...
];

const FILTER_TAGS = [
  { label: 'All', value: 'All' },
  { label: 'Music', value: 'Music', icon: FiMusic },
  { label: 'Dance', value: 'Dance', icon: FiMic },
  { label: 'Art', value: 'Art', icon: FiFeather },
  { label: 'Tech', value: 'Tech', icon: FiCode },
  { label: 'Day 1', value: 'Day 1', icon: FiCalendar },
  { label: 'Day 2', value: 'Day 2', icon: FiCalendar },
];

export default function EventGrid() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Dynamic Filtering: Reacts instantly to filter tag clicks
  const filteredEvents = useMemo(() => {
    if (activeFilter === 'All') {
      return ALL_EVENTS;
    }
    return ALL_EVENTS.filter(event => 
      event.category === activeFilter || event.day === activeFilter
    );
  }, [activeFilter]);

  return (
    <div className="space-y-12">
      {/* Filter Bar */}
      <div className="flex flex-wrap justify-center gap-3 p-4 bg-black/50 backdrop-blur-sm rounded-xl shadow-2xl border border-white/10 mx-auto max-w-4xl">
        {FILTER_TAGS.map((tag) => (
          <button
            key={tag.value}
            onClick={() => setActiveFilter(tag.value)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
              ${activeFilter === tag.value 
                ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/50 scale-105'
                // ? 'bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500'
                : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
              }
            `}
          >
            {tag.icon && <tag.icon className="w-4 h-4" />}
            <span>{tag.label}</span>
          </button>
        ))}
      </div>

      {/* Event Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <p className="text-xl text-white/70">No events found for this filter. Try a different one! 😟</p>
          </div>
        )}
      </div>
    </div>
  );
}