"use client";

import { useEffect, useState } from 'react';

const CountdownAndStats = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // 📌 Set target date to 23 days from now
    const now = new Date();
    const targetDate = new Date(now.getTime() + (23 * 24 * 60 * 60 * 1000));

    const calculateTimeLeft = () => {
      const nowTime = new Date();
      const difference = targetDate - nowTime;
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
    <section className="relative py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center z-10">
        
        {/* Blur Background Container with Heading and Countdown */}
        <div className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-3xl p-8 md:p-12 max-w-5xl w-full shadow-2xl">
          
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
              style={{ 
                fontFamily: 'var(--font-myfont)',
                color: '#ffffff',
                WebkitTextFillColor: '#ffffff',
                textFillColor: '#ffffff'
              }}
            >
              ARE YOU READY!!
            </h2>
          </div>

          {/* Countdown Timer */}
          <div className="max-w-4xl w-full mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="group text-center cursor-target">
                  <div className="border border-white/20 rounded-2xl p-6 sm:p-8 transform group-hover:scale-105 group-hover:border-purple-400/50 transition-all duration-300 shadow-2xl bg-white/5">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 font-mono drop-shadow-lg">
                      {value.toString().padStart(2, '0')}
                    </div>
                    <div className="text-white/80 text-sm sm:text-base uppercase tracking-wider font-medium">
                      {unit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Bar -->iski itni jarrurat ni hai abhi<-- */}

        {/* <div className="backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-4xl w-full shadow-2xl bg-white/5">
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
        </div> */}
      </div>
    </section>
  );
};

export default CountdownAndStats;
