// src/components/navbar.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Start transition at 30vh, complete at 100vh (faster transition)
      const startScroll = window.innerHeight * 0.3;
      const endScroll = window.innerHeight;

      if (scrollY < startScroll) {
        setScrollProgress(0);
      } else if (scrollY > endScroll) {
        setScrollProgress(1);
      } else {
        // Gradual progress between 0 and 1
        const progress = (scrollY - startScroll) / (endScroll - startScroll);
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'EVENTS', href: '/events' },
    { name: 'ABOUT', href: '/about' },
    { name: 'TEAM', href: '/team' },
  ];

  return (
    <>
      {/* Navbar - Smoothly transitions from center to left */}
      <nav className="fixed top-0 left-0 right-0 z-50">
        <div
          className="transition-all duration-700 ease-in-out"
          style={{
            padding: '20px',
          }}
        >
          <div
            className="transition-all duration-700 ease-in-out rounded-full shadow-lg backdrop-blur-lg"
            style={{
      //         background: scrollProgress > 0
      //           ? `linear-gradient(to right, 
      // rgb(103, 232, 249),  /* from-cyan-300 */
      // rgb(96, 165, 250),   /* via-blue-400 */
      // rgb(168, 85, 247))`  /* to-purple-500 */
      //           : 'transparent',
              background: scrollProgress > 0
              ? 'linear-gradient(to right, #a855f7, #ec4899)':'transparent',
              backdropFilter: scrollProgress > 0 ? 'blur(20px)' : 'blur(10px)',
              border: scrollProgress > 0
                ? '2px solid rgba(255, 255, 255, 0.2)'
                : '1px solid rgba(255, 255, 255, 0.1)',
              height: scrollProgress > 0 ? '60px' : '80px',
              width: scrollProgress > 0 ? 'fit-content' : '100%',
              // Smooth transition from center (50%) to left (0)
              marginLeft: `${50 - (scrollProgress * 50)}%`,
              transform: `translateX(-${50 - (scrollProgress * 50)}%)`,
            }}
          >
            <div
              className="flex items-center transition-all duration-1000 ease-in-out h-full"
              style={{
                padding: scrollProgress > 0 ? '0 24px' : '0 32px',
                justifyContent: 'center',
              }}
            >
              {/* Navigation Links */}
              <div
                className="flex items-center transition-all duration-700 ease-in-out"
                style={{
                  gap: scrollProgress > 0 ? '12px' : '48px',
                }}
              >
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setActiveItem(item.href)}
                    className="hidden md:block relative font-semibold tracking-wide transition-all duration-700 ease-in-out rounded-full whitespace-nowrap"
                    style={{
                      fontSize: scrollProgress > 0 ? '14px' : '16px',
                      padding: scrollProgress > 0 ? '8px 16px' : '12px 28px',
                      background: activeItem === item.href
                        ? 'white'
                        : 'transparent',
                      color: activeItem === item.href
                        ? 'rgb(147, 51, 234)'
                        : 'white',
                      boxShadow: activeItem === item.href ? '0 10px 25px rgba(0,0,0,0.2)' : 'none',
                      transform: activeItem === item.href ? 'scale(1.05)' : 'scale(1)',
                    }}
                    onMouseEnter={(e) => {
                      if (activeItem !== item.href) {
                        e.target.style.background = 'rgba(255,255,255,0.2)';
                        e.target.style.transform = 'scale(1.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeItem !== item.href) {
                        e.target.style.background = 'transparent';
                        e.target.style.transform = 'scale(1)';
                      }
                    }}
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors duration-300"
                >
                  <div className="w-6 h-0.5 bg-white mb-1.5 transition-all duration-300"></div>
                  <div className="w-6 h-0.5 bg-white transition-all duration-300"></div>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-gray-200 shadow-lg rounded-3xl overflow-hidden">
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setActiveItem(item.href);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`block py-3 text-base font-medium transition-all duration-300 ${activeItem === item.href
                      ? 'text-gray-900 bg-gray-100 rounded-lg px-4'
                      : 'text-gray-600 hover:text-gray-900 px-4'
                      }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;