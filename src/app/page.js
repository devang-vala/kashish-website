import EventSection from '@/components/Homepage/EventSection';
import Landing from '@/components/Homepage/Landing';
import ThemeRevealSection from '@/components/Homepage/ThemeRevealSection';

export default function Home() {
  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('/home/home-landing.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      <Landing />
      <ThemeRevealSection/>
      <EventSection />
    </div>
  );
}
