// src/components/navbar.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'EVENTS', href: '/events' },
    { name: 'ABOUT', href: '/about' },
    { name: 'TEAM', href: '/team' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
      {/* Right Section - KASHISH Logo (Bigger text, aligned to right) */}
      <Link 
        href="/"
        onClick={() => setActiveItem('/')}
        className="absolute right-0 top-0 flex flex-col items-end justify-start pt-8 pr-8 group"
      >
        <div className="text-right">
          <div className="text-9xl md:text-[10rem] lg:text-[14rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 tracking-tight group-hover:scale-105 transition-transform duration-300 drop-shadow-2xl leading-none">
            KASHISH
          </div>
          <div className="text-7xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 tracking-wide mt-2 drop-shadow-lg">
            2k25
          </div>
        </div>
      </Link>

      {/* Curved Navbar - Left side */}
      <div className="absolute left-8 top-8 w-auto h-16">
        <div className={`h-full transition-all duration-500 rounded-full shadow-lg flex items-center ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-xl border border-gray-200' 
            : 'bg-white/90 backdrop-blur-md border border-white/30'
        }`}>
          <div className="flex items-center justify-evenly gap-2 px-6 w-full">
            {/* Navigation Links with Nav Pill Effect */}
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setActiveItem(item.href)}
                className={`hidden md:block relative text-sm font-semibold tracking-wide transition-all duration-300 px-6 py-2.5 rounded-full ${
                  activeItem === item.href 
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 text-white shadow-lg transform scale-105' 
                    : 'text-gray-700 hover:bg-gray-100 hover:scale-105'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-300"
            >
              <div className="w-6 h-0.5 bg-gray-700 mb-1.5 transition-all duration-300"></div>
              <div className="w-6 h-0.5 bg-gray-700 transition-all duration-300"></div>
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
                className={`block py-3 text-base font-medium transition-all duration-300 ${
                  activeItem === item.href 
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
    </nav>
  );
};

export default Navbar;