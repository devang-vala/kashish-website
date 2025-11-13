'use client';

import { useState } from "react";
import { Instagram, Mail, MapPin, Calendar, Music } from "lucide-react";

const CYBER_PINK = "#FF66CC"
const CYBER_PURPLE = "#A020F0"


// Component to render text with mixed fonts
const MixedFontText = ({ text, className = "", style = {} }) => {
  if (!text) return null;
  
  const segments = [];
  let currentSegment = { text: '', isLetters: /[a-zA-Z]/.test(text[0]) };
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const isLetter = /[a-zA-Z]/.test(char);
    
    if (isLetter === currentSegment.isLetters) {
      currentSegment.text += char;
    } else {
      segments.push(currentSegment);
      currentSegment = { text: char, isLetters: isLetter };
    }
  }
  segments.push(currentSegment);
  
  return (
    <span className={className} style={style}>
      {segments.map((segment, idx) => (
        <span
          key={idx}
          style={{
            fontFamily: segment.isLetters 
              ? 'var(--font-myfont), monospace' 
              : '"Inter", system-ui, sans-serif'
          }}
        >
          {segment.text}
        </span>
      ))}
    </span>
  );
};

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [openSection, setOpenSection] = useState(null); // for mobile accordion
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [logoClickTimeout, setLogoClickTimeout] = useState(null);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://www.instagram.com/kashish.svnit",
      color: "#E1306C"
    },
    {
      name: "Email",
      icon: Mail,
      href: "https://mail.google.com/mail/?view=cm&to=gs@svnit.ac.in",
      color: CYBER_PINK
    },
    {
      name: "Location",
      icon: MapPin,
      href: "#",
      color: CYBER_PURPLE
    }
  ];

  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "Events", href: "/events" },
    { label: "About Us", href: "/about" },
  ];

  const eventInfo = [
    { label: "Theme", value: "Coachella Vibes" },
    { label: "Year", value: "2025" },
    { label: "Venue", value: "SVNIT Campus" }
  ];

  // Logo click handler for Easter egg
  const handleLogoClick = () => {
    const newCount = logoClickCount + 1;
    setLogoClickCount(newCount);

    // Clear existing timeout
    if (logoClickTimeout) {
      clearTimeout(logoClickTimeout);
    }

    // Redirect after 3 clicks
    if (newCount === 2) {
      window.open('https://www.instagram.com/seedhe_mojj/', '_blank');
      setLogoClickCount(0);
    } else {
      // Reset counter after 2 seconds of inactivity
      const timeout = setTimeout(() => {
        setLogoClickCount(0);
      }, 2000);
      setLogoClickTimeout(timeout);
    }
  };

  return (
    <footer className="relative bg-black text-white overflow-hidden" style={{ 
              fontFamily: 'var(--font-myfont), monospace',
              color: '#ffffff',
              WebkitTextFillColor: '#ffffff',
              textFillColor: '#ffffff'
            }}>
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(${CYBER_PINK}22 1px, transparent 1px),
              linear-gradient(90deg, ${CYBER_PINK}22 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }} 
        />
      </div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-transparent before:via-[#FFD800] before:to-transparent before:animate-scanline before:opacity-30" />

      {/* Top Border with Glow */}
      <div 
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, transparent, ${CYBER_PINK}, ${CYBER_PURPLE}, ${CYBER_PINK}, transparent)`,
          boxShadow: `0 0 20px ${CYBER_PINK}, 0 0 40px ${CYBER_PURPLE}`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="animate-slideUp space-y-6" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/djzfppr3j/image/upload/v1761978883/Kashish-Logo_hto4kx.png" 
                alt="Kashish Logo"
                className="rounded-full w-[60px] h-[60px] object-cover cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
                onClick={handleLogoClick}
                style={{
                  filter: 'drop-shadow(0 0 18px rgba(255, 102, 204, 0.9)) drop-shadow(0 0 30px rgba(255, 102, 204, 0.6))',
                  transform: logoClickCount > 0 ? `scale(${1 + logoClickCount * 0.05})` : 'scale(1)',
                }}
              />

              <div>
                <h3 
                  className="text-4xl md:text-3xl font-medium md:font-bold animate-neonPulse"
                  style={{ color: CYBER_PINK }}
                >
                  KASHISH
                </h3>
                <MixedFontText 
                  text="2K25" 
                  className="text-lg md:text-base font-medium md:font-bold" 
                  style={{ color: CYBER_PURPLE}} 
                />
              </div>
            </div>
            <MixedFontText 
              text="Experience the ultimate fresher's party with Coachella vibes meets energy. Where music, lights, and memories collide."
              className="text-gray-400 text-lg md:text-base leading-relaxed font-medium md:font-normal"
            />
            <div className="flex items-center gap-2 text-lg md:text-base">
              <Music className="w-4 h-4" style={{ color: CYBER_PINK }} />
              <MixedFontText 
                text="Coachella Theme Festival"
                className="text-gray-400 font-medium md:font-normal"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
            {/* Desktop heading */}
            <h4 
              className="hidden md:block text-xl font-bold mb-6 uppercase tracking-wider animate-neonPulse"
              style={{ color: CYBER_PINK }}
            >
              Quick Links
            </h4>

            {/* Mobile accordion header */}
            <button
              className="w-full md:hidden flex items-center justify-between mb-4 text-2xl md:text-xl font-medium md:font-bold uppercase tracking-wider"
              onClick={() => setOpenSection(openSection === 'quick' ? null : 'quick')}
              aria-expanded={openSection === 'quick'}
              aria-controls="footer-quick-links"
            >
              <span style={{ color: CYBER_PINK }}>Quick Links</span>
              <span className="text-xl">{openSection === 'quick' ? '−' : '+'}</span>
            </button>

            <ul id="footer-quick-links" className={`space-y-3 ${openSection === 'quick' ? 'block' : 'hidden'} md:block`}>
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white group transition-all duration-300 hover:translate-x-2 text-lg md:text-base font-medium md:font-normal"
                    onMouseEnter={() => setHoveredLink(link.label)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <span 
                      className="w-0 h-px transition-all duration-300 group-hover:w-4"
                      style={{ backgroundColor: hoveredLink === link.label ? CYBER_PINK: 'transparent' }}
                    />
                    <span className="hover:animate-glitch">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Info */}
          <div className="animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <h4 
              className="hidden md:block text-xl font-bold mb-6 uppercase tracking-wider animate-neonPulse"
              style={{ color: CYBER_PURPLE }}
            >
              Event Info
            </h4>

            <button
              className="w-full md:hidden flex items-center justify-between mb-4 text-2xl md:text-xl font-medium md:font-bold uppercase tracking-wider"
              onClick={() => setOpenSection(openSection === 'event' ? null : 'event')}
              aria-expanded={openSection === 'event'}
              aria-controls="footer-event-info"
            >
              <span style={{ color: CYBER_PURPLE }}>Event Info</span>
              <span className="text-xl">{openSection === 'event' ? '−' : '+'}</span>
            </button>

            <ul id="footer-event-info" className={`space-y-4 ${openSection === 'event' ? 'block' : 'hidden'} md:block`}>
              {eventInfo.map((info, idx) => (
                <li key={idx} className="space-y-1">
                  <MixedFontText text={info.label} className="text-base md:text-sm text-gray-500 uppercase tracking-wide block font-medium md:font-normal" />
                  <MixedFontText text={info.value} className="text-lg md:text-white font-medium md:font-semibold block" />
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Section */}
          <div className="animate-slideUp" style={{ animationDelay: '0.4s' }}>
            <h4 className="hidden md:block text-xl font-bold mb-6 uppercase tracking-wider animate-neonPulse" style={{ color: CYBER_PINK }}>
              Connect
            </h4>

            <button
              className="w-full md:hidden flex items-center justify-between mb-4 text-2xl md:text-xl font-medium md:font-bold uppercase tracking-wider"
              onClick={() => setOpenSection(openSection === 'connect' ? null : 'connect')}
              aria-expanded={openSection === 'connect'}
              aria-controls="footer-connect"
            >
              <span style={{ color: CYBER_PINK }}>Connect</span>
              <span className="text-xl">{openSection === 'connect' ? '−' : '+'}</span>
            </button>

            <div id="footer-connect" className={`${openSection === 'connect' ? 'block' : 'hidden'} md:block space-y-4`}>
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : '_self'}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300 group text-lg md:text-base font-medium md:font-normal"
                  >
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, ${social.color}22, transparent)`,
                        border: `1px solid ${social.color}44`,
                      }}
                    >
                      <Icon className="w-5 h-5 transition-colors duration-300" style={{ color: social.color }} />
                    </div>
                    <span className="hover:animate-glitch">{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="relative pt-8 mt-8"
          style={{
            borderTop: `1px solid ${CYBER_PINK}33`,
            clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)'
          }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-gray-500 text-lg md:text-base font-medium md:font-normal">
              <Calendar className="w-4 h-4" style={{ color: CYBER_PINK }} />
              <span style={{ fontFamily: '"Inter", system-ui, sans-serif' }}>© 2025 Kashish SVNIT. All Rights Reserved.</span>
            </div>
            <div className="flex items-center gap-6 text-lg md:text-base font-medium md:font-normal">
              <a 
                href="#privacy" 
                className="text-gray-500 hover:text-white transition-colors hover:animate-glitch"
              >
                Privacy Policy
              </a>
              <a 
                href="#terms" 
                className="text-gray-500 hover:text-white transition-colors hover:animate-glitch"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Secret Footer Credit - Hidden Hover Effect */}
        <div className="mt-8 text-center relative">
  {/* Mobile tap indicator - only show if not revealed */}
  {!secretRevealed && (
    <div 
      className="md:hidden mb-2 cursor-pointer"
      onClick={() => setSecretRevealed(true)}
    >
      <span className="text-xs text-gray-700 animate-bounce">👆 tap here</span>
    </div>
  )}
  
  <div 
    className={`transition-opacity duration-500 ease-in-out ${
      secretRevealed ? 'opacity-100' : 'opacity-0 md:hover:opacity-100'
    }`}
    onClick={() => setSecretRevealed(true)}
  >
          <MixedFontText 
            text="made with love "
            className="text-sm text-gray-600 hover:text-gray-400 inline transition-colors duration-300 font-normal"
          />
          <span className="text-sm inline" style={{ color: CYBER_PINK }}>❤️</span>
          <MixedFontText 
            text=" by "
            className="text-sm text-gray-600 hover:text-gray-400 inline transition-colors duration-300 font-normal"
          />
          <a
            href="https://www.instagram.com/seedhe_mojj"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm inline transition-all duration-300 hover:animate-glitch font-medium"
            style={{ 
              color: CYBER_PINK,
              textShadow: 'none',
            }}
            onMouseEnter={(e) => {
              e.target.style.textShadow = `0 0 10px ${CYBER_PINK}, 0 0 20px ${CYBER_PINK}`;
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = 'none';
            }}
          >
            seedhe moj
          </a>
        </div></div>

        {/* Decorative Corner Elements */}
        <div 
          className="absolute bottom-0 right-0 w-32 h-32 opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(circle at bottom right, ${CYBER_PINK}, transparent 70%)`,
          }}
        />
        <div 
          className="absolute top-0 left-0 w-32 h-32 opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(circle at top left, ${CYBER_PURPLE}, transparent 70%)`,
          }}
        />
      </div>
    </footer>
  );
}