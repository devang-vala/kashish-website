'use client';

import React, { useEffect, useRef, useState } from 'react';
import EventCard from '@/components/Event_page/EventCard';

// --- Icon Components (Replacing react-icons/fi) ---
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


const ALL_EVENTS = [
    { id: 1, title: 'Rhythm Rumble', category: 'Music', day: 'Day 1', icon: FiMusic, brief: 'Clash of bands and solo performers. Bring your best.', date: '10 Nov', time: '18:00', venue: 'Main Stage', description: 'A comprehensive musical competition featuring various genres. Prizes for the top three acts. Contact: John Doe (9876543210).', prize: '₹20,000 + Merch', coordinator: 'John Doe', contact: '9876543210', image: '/coachella3.png' },
    { id: 2, title: 'Code Blitz', category: 'Tech', day: 'Day 2', icon: FiCode, brief: '24-hour hackathon. Build the future, win big.', date: '11 Nov', time: '09:00', venue: 'Auditorium Hall', description: 'A fast-paced coding competition where teams develop innovative solutions. Rules include strict time limits and theme-based development. Contact: Jane Smith (9998887776).', prize: '₹30,000 + Internship Opps', coordinator: 'Jane Smith', contact: '9998887776', image: '/coachella2.png' },
    { id: 3, title: 'Street Cypher', category: 'Dance', day: 'Day 2', icon: FiMic, brief: 'Open-style dance battle. Show off your moves.', date: '11 Nov', time: '16:00', venue: 'Open Ground', description: 'A high-energy, open-style dance battle. Judges will score based on originality, technique, and musicality. Contact: Mike Ross (9000111222).', prize: 'Trophy + ₹15,000', coordinator: 'Mike Ross', contact: '9000111222', image: '/coachella1.png' },
    { id: 4, title: 'Canvas King', category: 'Art', day: 'Day 1', icon: FiFeather, brief: 'Live painting competition. Express your creativity.', date: '10 Nov', time: '14:00', venue: 'Art Block', description: 'Participants will create a painting based on a surprise theme announced at the start. All materials provided. Contact: Rachel Green (9900990099).', prize: 'Art Kit + ₹10,000', coordinator: 'Rachel Green', contact: '9900990099', image: '/coachella4.png' },
    { id: 5, title: 'Sunriser Summit', category: 'Tech', day: 'Day 1', icon: FiSun, brief: 'A technical paper presentation on emerging tech.', date: '12 Nov', time: '10:00', venue: 'Seminar Hall', description: 'Present your research on AI, Blockchain, or Sustainable Tech. Best presentations win. Contact: Donna Paulsen (9112233445).', prize: 'Certificate + ₹12,000', coordinator: 'Donna Paulsen', contact: '9112233445', image: '/coachella5.png' },
];

function EventsPage() {
    const sectionRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [scrollY, setScrollY] = useState(0);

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
    const headingParallax = scrollProgress * 15;

    return (
        <div ref={sectionRef} className="relative w-full min-h-screen pt-20">
            <div
                className="fixed inset-0 pointer-events-none z-[-1]"
                style={{
                    backgroundImage: "url('/background.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: `translate3d(0, ${scrollY * 0.3}px, 0) scale(1.05)`,
                }}
            />

            <div className="relative z-10 flex flex-row max-lg:flex-col w-full min-h-screen">
                
                <div 
                    className="flex-none w-[14%] max-lg:w-full flex items-center justify-center py-8 lg:py-0"
                    style={{ transform: `translateY(${-headingParallax}px)`, transition: 'transform 0.05s ease-out' }}
                >
                    <h1 
                        className="font-bold whitespace-nowrap lg:rotate-[-90deg] text-white"
                        style={{ 
                            fontFamily: 'var(--font-myfont)',
                            fontSize: 'clamp(6rem, 12vw, 24rem)',
                            textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
                        }}
                    >
                        EVENTS
                    </h1>
                </div>

                <div className="flex-grow w-[86%] max-lg:w-full">
                    <div className="hidden lg:flex h-[105vh] p-4 gap-1.5">
                        
                        <div 
                            className="w-[45%] h-full"
                            style={{ transform: `translateY(${-card1Parallax}px)`, transition: 'transform 0.05s ease-out' }}
                        >
                            {ALL_EVENTS[0] && <EventCard event={ALL_EVENTS[0]} />}
                        </div>
                        
                        <div 
                            className="w-[40%] h-full"
                            style={{ transform: `translateY(${-card2Parallax}px)`, transition: 'transform 0.05s ease-out' }}
                        >
                           {ALL_EVENTS[1] && <EventCard event={ALL_EVENTS[1]} />}
                        </div>
                        
                        <div 
                            className="relative w-[20%] h-[96%] flex flex-col items-center justify-center border-2 border-white/20 rounded-lg group cursor-pointer backdrop-blur-sm"
                            style={{
                                background: 'linear-gradient(135deg, rgba(26, 10, 46, 0.8) 0%, rgba(15, 5, 21, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)',
                                transform: `translateY(${-checkoutParallax}px)`,
                                transition: 'transform 0.05s ease-out',
                            }}
                        >
                            <div className="rotate-[-90deg]">
                                <p className="text-white text-7xl font-bold whitespace-nowrap" style={{ fontFamily: 'var(--font-myfont)' }}>
                                    MORE EVENTS
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:hidden flex flex-col gap-4 p-4">
                        {ALL_EVENTS.map((event, index) => (
                             <div 
                                key={event.id}
                                className="w-full h-[35rem]"
                                style={{ transform: `translateY(${-scrollProgress * (10 + index * 2)}px)`, transition: 'transform 0.05s ease-out' }}
                            >
                               <EventCard event={event} />
                           </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto">
                {ALL_EVENTS.slice(2).map(event => (
                    <div key={event.id} className="h-[35rem]">
                       <EventCard event={event} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EventsPage;

