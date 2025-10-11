// app/components/navbar.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Events', href: '/events' },
    { name: 'About', href: '/about' },
    { name: 'Team', href: '/team' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-gradient-to-r from-purple-900 to-pink-800 shadow-2xl' 
        : 'bg-transparent'
    }`}>
      <div className={`max-w-7xl mx-auto transition-all duration-500 ${
        isScrolled ? 'px-4 sm:px-6 lg:px-8' : 'px-4 sm:px-6 lg:px-8'
      }`}>
        <div className="flex items-center justify-between h-16">
          {/* Logo with Holographic Effect */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="text-2xl font-bold transition-all duration-500 hover:scale-110"
              style={{ fontFamily: 'Boldones, sans-serif' }}
            >
              <span className="holographic-text">Kashish '25</span>
            </Link>
          </div>

          {/* Desktop Navigation with Interactive Menu Items */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative group px-6 py-3 transition-all duration-300 ${
                    isScrolled 
                      ? 'text-white hover:text-yellow-300' 
                      : 'text-white hover:text-yellow-300'
                  }`}
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  <span className="relative z-10 font-medium">{item.name}</span>
                  
                  {/* Animated Background - Only show on hover */}
                  <span className={`absolute inset-0 bg-gradient-to-r from-purple-500/80 to-pink-500/80 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 opacity-0 group-hover:opacity-100 blur-sm group-hover:blur-0 ${
                    isScrolled ? '' : ''
                  }`}></span>
                  
                  {/* Border Glow */}
                  <span className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10">
                    <span className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-sm group-hover:blur-md transition-all duration-300"></span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`relative w-8 h-8 flex items-center justify-center focus:outline-none transition-colors duration-300 group ${
                isScrolled 
                  ? 'text-white hover:text-yellow-300' 
                  : 'text-white hover:text-yellow-300'
              }`}
            >
              {/* Animated Hamburger */}
              <span className={`absolute w-6 h-0.5 bg-current transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
              }`} />
              <span className={`absolute w-6 h-0.5 bg-current transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`} />
              <span className={`absolute w-6 h-0.5 bg-current transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
              }`} />
              
              {/* Glow Effect */}
              <span className="absolute inset-0 bg-current opacity-0 group-hover:opacity-20 rounded-full blur-sm transition-opacity duration-300"></span>
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className={`md:hidden transition-all duration-300 ${
            isScrolled 
              ? 'bg-gradient-to-b from-purple-800 to-pink-700 border-purple-500' 
              : 'bg-white/10 backdrop-blur-xl border-white/20'
          } border rounded-2xl mt-2 shadow-2xl`}>
            <div className="px-2 pt-2 pb-4 space-y-2 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative block px-4 py-3 rounded-xl transition-all duration-300 ${
                    isScrolled 
                      ? 'text-white hover:text-yellow-300' 
                      : 'text-white hover:text-yellow-300'
                  }`}
                  style={{ fontFamily: 'Lato, sans-serif' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="relative z-10 font-medium">{item.name}</span>
                  
                  {/* Mobile item background effect */}
                  <span className={`absolute inset-0 rounded-xl scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                    isScrolled 
                      ? 'bg-gradient-to-r from-purple-600/50 to-pink-600/50' 
                      : 'bg-gradient-to-r from-purple-500/30 to-pink-500/30'
                  }`}></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;