import { useEffect, useState } from 'react';

const CountdownAndStats = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date('2025-02-15T00:00:00');
      const now = new Date();
      const difference = targetDate - now;
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Countdown Timer */}
        <div className="mb-16 max-w-4xl w-full">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="group text-center cursor-target">
                <div className="bg-black/40 backdrop-blur-lg border border-white/20 rounded-2xl p-6 sm:p-8 transform group-hover:scale-105 group-hover:border-purple-400/50 transition-all duration-300 shadow-2xl">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 font-mono drop-shadow-lg">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-white/80 text-sm sm:text-base uppercase tracking-wider font-medium">
                    {unit}
                  </div>
                </div>
                <div className="absolute inset-0 bg-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            ))}
          </div>
        </div>
        {/* Stats Bar */}
        <div className="bg-black/40 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-4xl w-full shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { number: '50+', label: 'Events' },
              { number: '1000+', label: 'Participants' },
              { number: '3', label: 'Days' },
              { number: '25+', label: 'Colleges' }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2 drop-shadow-lg">
                  {stat.number}
                </div>
                <div className="text-white/80 text-sm uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountdownAndStats;
