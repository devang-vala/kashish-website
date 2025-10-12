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
    { name: 'EVENTS', href: '/events' },
    { name: 'ABOUT', href: '/about' },
    { name: 'TEAM', href: '/team' },
    { name: 'LOGIN', href: '/login' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200' 
        : 'bg-white/90 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Empty left side - only for spacing */}
          <div className="flex-1"></div>

          {/* Center - Logo */}
          <Link 
            href="/" 
            className="flex items-center group absolute left-1/2 transform -translate-x-1/2"
            onClick={() => setActiveItem('/')}
          >
            <div className="text-left">
              <div className="text-2xl font-black text-gray-900 tracking-tight group-hover:scale-105 transition-transform duration-300">
                KASHISH
              </div>
              <div className="text-xs text-gray-600 font-medium tracking-wide mt-0.5">
                Fresher's Party 2k25
              </div>
            </div>
          </Link>

          {/* Right Section - All Navigation Items */}
          <div className="flex items-center space-x-6">
            {/* Navigation Links */}
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setActiveItem(item.href)}
                className={`hidden md:block relative text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeItem === item.href 
                    ? 'text-gray-900' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* CTA Button */}
            <button className="hidden md:block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2.5 rounded-full text-sm font-medium tracking-wide shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              Register Now
            </button>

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

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-lg">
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
              <div className="pt-4 border-t border-gray-200">
                <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg text-base font-medium shadow-lg">
                  Register Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Optional: Bottom border accent */}
      <div className="h-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500"></div>
    </nav>
  );
};

export default Navbar;