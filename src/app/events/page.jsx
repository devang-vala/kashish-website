'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';

// --- Icon Components ---
const FiMusic = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
);
const FiMic = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg>
);
const FiCode = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);
const FiFeather = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
);
const FiSun = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);
const FiCalendar = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);
const FiGift = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>
);
const FiUser = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);
const FiPhone = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
);
const FiCheckCircle = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const FiAlertTriangle = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
);
const FiMapPin = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);
const FiClock = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);

// --- UI Components ---
const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80" onClick={() => onOpenChange(false)}>{children}</div>;
};
const DialogContent = ({ className, children }) => <div className={`relative ${className}`} onClick={(e) => e.stopPropagation()}>{children}</div>;
const DialogHeader = ({ children }) => <div className="mb-4">{children}</div>;
const DialogTitle = ({ className, children }) => <h2 className={`text-2xl font-bold ${className}`}>{children}</h2>;
const DialogDescription = ({ className, children }) => <p className={`text-sm text-gray-400 ${className}`}>{children}</p>;
const Input = ({ className, ...props }) => <input className={`w-full p-2 rounded border bg-transparent ${className}`} {...props} />;
const Button = ({ className, children, ...props }) => <button className={`px-4 py-2 rounded font-semibold ${className}`} {...props}>{children}</button>;

// --- Event Detail Modal Component ---
function EventDetailsModal({ event, isOpen, onClose }) {
  const [name, setName] = useState('');
  const [collegeId, setCollegeId] = useState('');
  const [contact, setContact] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationMessage, setRegistrationMessage] = useState('');
  if (!event) return null;
  const Icon = event.icon;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !collegeId || !contact) {
      setRegistrationMessage('⚠️ Please fill in all fields.');
      return;
    }
    setIsSubmitting(true);
    setRegistrationMessage('');
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRegistrationMessage('✅ Successfully Registered! Check your email for confirmation.');
    setIsRegistered(true);
    setIsSubmitting(false);
  };

  const handleClose = () => {
      setName(''); setCollegeId(''); setContact('');
      setIsRegistered(false); setRegistrationMessage(''); setIsSubmitting(false);
      onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg w-full p-8 bg-black/60 backdrop-blur-xl border border-purple-500/30 shadow-2xl shadow-purple-900/50 rounded-2xl text-white">
        <div className="relative z-10">
          <DialogHeader>
            <div className="flex items-center space-x-3 mb-2">
              {Icon && <Icon className="w-8 h-8 text-pink-400" />}
              <DialogTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">{event.title}</DialogTitle>
            </div>
            <DialogDescription className="text-white/70">{event.brief}</DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            <p className="text-white/90">{event.description}</p>
            <div className="flex items-center text-sm font-semibold text-yellow-300"><FiGift className="w-4 h-4 mr-2" /><p>Prize: {event.prize}</p></div>
            <div className="space-y-1 pt-2 border-t border-white/10">
              <h4 className="text-lg font-bold text-purple-300">Coordinators</h4>
              <div className="text-sm text-white/80 flex items-center"><FiUser className="w-4 h-4 mr-2 text-pink-400" /><span>{event.coordinator}</span></div>
              <div className="text-sm text-white/80 flex items-center"><FiPhone className="w-4 h-4 mr-2 text-pink-400" /><span>{event.contact}</span></div>
            </div>
            <div className="w-full h-px bg-white/10 my-4" />
            <h4 className="text-xl font-bold text-pink-400 mb-4">Register Now</h4>
            {registrationMessage && <p className={`p-3 rounded-lg text-sm font-semibold ${isRegistered ? 'bg-green-600/20 text-green-400 border border-green-400' : 'bg-yellow-600/20 text-yellow-400 border border-yellow-400'} flex items-center`}>{isRegistered ? <FiCheckCircle className="mr-2" /> : <FiAlertTriangle className="mr-2" />}{registrationMessage.substring(2).trim()}</p>}
            {!isRegistered && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-pink-500" />
                <Input placeholder="College ID / Enrollment No." value={collegeId} onChange={(e) => setCollegeId(e.target.value)} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-pink-500" />
                <Input placeholder="Contact Number (e.g. 9876543210)" value={contact} onChange={(e) => setContact(e.target.value)} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-pink-500" />
                <Button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-black transition-all duration-300 shadow-lg shadow-purple-500/30">{isSubmitting ? 'Registering...' : 'Register Now'}</Button>
              </form>
            )}
            {isRegistered && <Button onClick={handleClose} className="w-full bg-white/10 text-white hover:bg-white/20">Close</Button>}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// --- Event Card Component ---
const DEFAULT_IMG_SRC = "/placeholder-img.jpg";
const EventCard = ({ event, onRegisterClick }) => {
  const Icon = event.icon;
  return (
    <div className="relative w-full h-full group cursor-pointer" onClick={onRegisterClick}>
      <svg viewBox="0 0 700 400" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <path d="M10 390 H690 V10 H150 Q140 10 140 20 V40 H10 Z" fill="none" stroke="white" strokeWidth="2" strokeLinejoin="round" className="transition-all duration-300 group-hover:stroke-[#b8a6ff]" />
      </svg>
      <div className="absolute top-[12%] left-[3%] right-[3%] bottom-[5%] bg-black/50 backdrop-blur-md rounded-sm group-hover:bg-black/60 transition-all duration-300 p-4 flex flex-col overflow-y-auto">
        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4 border border-white/10 flex-shrink-0">
          <img src={event.image || DEFAULT_IMG_SRC} alt={event.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" onError={(e) => { e.currentTarget.src = DEFAULT_IMG_SRC; }} />
        </div>
        <div className="flex flex-col flex-grow text-left">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase font-bold text-pink-400 border border-pink-400 px-3 py-1 rounded-full bg-pink-400/10">{event.category}</span>
            {Icon && <Icon className="w-8 h-8 text-pink-400 flex-shrink-0" />}
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight text-white mb-2">{event.title}</h3>
          <p className="text-white/70 text-sm mb-4">{event.brief}</p>
          <div className="flex-grow"></div>
          <div className="space-y-1 text-sm text-white/80 mb-4 mt-auto">
            <div className="flex items-center"><FiClock className="w-4 h-4 mr-2 text-yellow-400" /><span>{event.date} at {event.time}</span></div>
            <div className="flex items-center"><FiMapPin className="w-4 h-4 mr-2 text-yellow-400" /><span>{event.venue} ({event.day})</span></div>
          </div>
          <button onClick={onRegisterClick} className="w-full text-center text-sm font-bold px-6 py-3 rounded-lg transition-all duration-300 text-white hover:scale-105 hover:brightness-110" style={{ background: 'linear-gradient(to right, #a855f7, #ec4899)' }}>View Details & Register</button>
        </div>
      </div>
    </div>
  );
};


const ALL_EVENTS = [
    { id: 1, title: 'Rhythm Rumble', category: 'Music', day: 'Day 1', icon: FiMusic, brief: 'Clash of bands and solo performers. Bring your best.', date: '10 Nov', time: '18:00', venue: 'Main Stage', description: 'A comprehensive musical competition featuring various genres. Prizes for the top three acts. Contact: John Doe (9876543210).', prize: '₹20,000 + Merch', coordinator: 'John Doe', contact: '9876543210', image: '/coachella3.png' },
    { id: 2, title: 'Code Blitz', category: 'Tech', day: 'Day 2', icon: FiCode, brief: '24-hour hackathon. Build the future, win big.', date: '11 Nov', time: '09:00', venue: 'Auditorium Hall', description: 'A fast-paced coding competition where teams develop innovative solutions. Rules include strict time limits and theme-based development. Contact: Jane Smith (9998887776).', prize: '₹30,000 + Internship Opps', coordinator: 'Jane Smith', contact: '9998887776', image: '/coachella2.png' },
    { id: 3, title: 'Street Cypher', category: 'Dance', day: 'Day 2', icon: FiMic, brief: 'Open-style dance battle. Show off your moves.', date: '11 Nov', time: '16:00', venue: 'Open Ground', description: 'A high-energy, open-style dance battle. Judges will score based on originality, technique, and musicality. Contact: Mike Ross (9000111222).', prize: 'Trophy + ₹15,000', coordinator: 'Mike Ross', contact: '9000111222', image: '/coachella1.png' },
    { id: 4, title: 'Canvas King', category: 'Art', day: 'Day 1', icon: FiFeather, brief: 'Live painting competition. Express your creativity.', date: '10 Nov', time: '14:00', venue: 'Art Block', description: 'Participants will create a painting based on a surprise theme announced at the start. All materials provided. Contact: Rachel Green (9900990099).', prize: 'Art Kit + ₹10,000', coordinator: 'Rachel Green', contact: '9900990099', image: '/coachella4.png' },
    { id: 5, title: 'Sunriser Summit', category: 'Tech', day: 'Day 1', icon: FiSun, brief: 'A technical paper presentation on emerging tech.', date: '12 Nov', time: '10:00', venue: 'Seminar Hall', description: 'Present your research on AI, Blockchain, or Sustainable Tech. Best presentations win. Contact: Donna Paulsen (9112233445).', prize: 'Certificate + ₹12,000', coordinator: 'Donna Paulsen', contact: '9112233445', image: '/coachella5.png' },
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

function EventsPage() {
    const sectionRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [scrollY, setScrollY] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredEvents = useMemo(() => {
        if (activeFilter === 'All') {
            return ALL_EVENTS;
        }
        return ALL_EVENTS.filter(event => 
            event.category === activeFilter || event.day === activeFilter
        );
    }, [activeFilter]);

    const handleOpenModal = (event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedEvent(null), 300);
    };

    useEffect(() => {
        document.body.style.backgroundImage = "url('/mountainbg.jpg')";
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center bottom';
        document.body.style.backgroundAttachment = 'fixed';
        const handleScroll = () => {
            setScrollY(window.scrollY);
            if (sectionRef.current) {
                const rect = sectionRef.current.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                const start = windowHeight;
                const end = -rect.height;
                const current = rect.top;
                const progress = Math.max(0, Math.min(1, (start - current) / (start - end)));
                setScrollProgress(progress);
            }
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.body.style.backgroundImage = "";
        }
    }, []);

    const card1Parallax = scrollProgress * 30;
    const card2Parallax = scrollProgress * 50;
    const checkoutParallax = scrollProgress * 20;

    const eventCard1 = filteredEvents[0];
    const eventCard2 = filteredEvents[1];
    const remainingEvents = filteredEvents.slice(2);

    return (
        <>
            {/* CHANGED: Removed pt-20. Assumes a transparent navbar is used in layout.jsx */}
            <div ref={sectionRef} className="relative w-full min-h-screen">
                <div className="fixed inset-0 pointer-events-none z-[-1]" style={{ backgroundImage: "url('/background.png')", backgroundSize: 'cover', backgroundPosition: 'center', transform: `translate3d(0, ${scrollY * 0.3}px, 0) scale(1.05)`}} />
                
                {/* Centered Title with toned-down style */}
                <header className="text-center pt-24 pb-12">
                    <h1 
                        className="text-7xl sm:text-8xl lg:text-9xl font-black uppercase"
                        style={{
                            fontFamily: "var(--font-myfont)",
                            color: "#FFFACD", // Softer yellow (Lemon Chiffon)
                            textShadow: "0 0 8px rgba(255, 250, 205, 0.5), 0 0 12px rgba(0,0,0,0.5)" // Reduced glow
                        }}
                    >
                        EVENTS
                    </h1>
                </header>

                {/* Filter Bar */}
                <div className="flex flex-wrap justify-center gap-3 p-4 bg-black/50 backdrop-blur-sm rounded-xl shadow-2xl border border-white/10 mx-auto max-w-4xl mb-12">
                    {FILTER_TAGS.map((tag) => (
                        <button
                            key={tag.value}
                            onClick={() => setActiveFilter(tag.value)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeFilter === tag.value ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg scale-105' : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                        >
                            {tag.icon && <tag.icon className="w-4 h-4" />}
                            <span>{tag.label}</span>
                        </button>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="relative z-10 flex flex-row max-lg:flex-col w-full">
                    <div className="flex-grow w-full">
                        <div className="hidden lg:flex h-[90vh] px-4 gap-2.5 justify-center">
                            {eventCard1 && (
                                <div className="w-[35%] h-full" style={{ transform: `translateY(${-card1Parallax}px)`, transition: 'transform 0.05s ease-out' }}>
                                    <EventCard event={eventCard1} onRegisterClick={() => handleOpenModal(eventCard1)} />
                                </div>
                            )}
                            {eventCard2 && (
                                <div className="w-[30%] h-full" style={{ transform: `translateY(${-card2Parallax}px)`, transition: 'transform 0.05s ease-out' }}>
                                   <EventCard event={eventCard2} onRegisterClick={() => handleOpenModal(eventCard2)} />
                                </div>
                            )}
                            {/* <div className="relative w-[20%] h-[96%] flex flex-col items-center justify-center border-2 border-white/20 rounded-lg group cursor-pointer backdrop-blur-sm" style={{ background: 'linear-gradient(135deg, rgba(26, 10, 46, 0.8) 0%, rgba(15, 5, 21, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)', transform: `translateY(${-checkoutParallax}px)`, transition: 'transform 0.05s ease-out' }}>
                                <div className="rotate-[-90deg]">
                                    <p className="text-white text-6xl font-bold whitespace-nowrap" style={{ fontFamily: 'var(--font-myfont)' }}>MORE EVENTS</p>
                                </div>
                            </div> */}
                        </div>

                        {/* Mobile View */}
                        <div className="lg:hidden flex flex-col gap-4 p-4">
                            {filteredEvents.map((event, index) => (
                                 <div key={event.id} className="w-full h-[35rem]" style={{ transform: `translateY(${-scrollProgress * (10 + index * 2)}px)`, transition: 'transform 0.05s ease-out' }}>
                                   <EventCard event={event} onRegisterClick={() => handleOpenModal(event)} />
                               </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                {/* Remaining Events Grid */}
                {remainingEvents.length > 0 && (
                    <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto mt-10">
                        {remainingEvents.map(event => (
                            <div key={event.id} className="h-[35rem]">
                               <EventCard event={event} onRegisterClick={() => handleOpenModal(event)} />
                            </div>
                        ))}
                    </div>
                )}

                {filteredEvents.length === 0 && (
                     <div className="text-center py-20">
                        <p className="text-2xl text-white/70 font-bold">No events found for this filter. 😟</p>
                    </div>
                )}

            </div>
            <EventDetailsModal event={selectedEvent} isOpen={isModalOpen} onClose={handleCloseModal} />
        </>
    );
}

export default EventsPage;

