"use client";

import { useEffect, useState } from "react";

const CountdownAndStats = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // 🎯 Target: 14 November 2025, 00:00:00 IST
    // IST = UTC + 5 hours 30 minutes → So convert IST midnight to UTC
    const targetDate = new Date(Date.UTC(2025, 10, 13, 18, 30, 0)); 
    // (Month is 0-indexed → 10 = November)

    const calculateTimeLeft = () => {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();

      if (diff > 0) {
        return {
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        };
      } else {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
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
        <div className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-3xl p-8 md:p-12 max-w-5xl w-full shadow-2xl">
          <div className="text-center mb-12">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
              style={{
                fontFamily: "var(--font-myfont)",
                color: "#ffffff",
                WebkitTextFillColor: "#ffffff",
                textFillColor: "#ffffff",
              }}
            >
              ARE YOU READY!!
            </h2>
          </div>

          {/* Countdown Timer */}
          <div className="max-w-4xl w-full mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="group text-center">
                  <div className="border border-white/20 rounded-2xl p-6 sm:p-8 transform group-hover:scale-105 group-hover:border-purple-400/50 transition-all duration-300 shadow-2xl bg-white/5">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 font-mono drop-shadow-lg">
                      {value.toString().padStart(2, "0")}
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
      </div>
    </section>
  );
};

export default CountdownAndStats;
