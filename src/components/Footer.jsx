'use client';

import { useState } from "react"
import { Instagram, Mail, MapPin, Calendar, Music } from "lucide-react"

const CYBER_YELLOW = "#FFD800"
const NEON_GREEN = "#39FF14"

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState(null)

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
      href: "mailto:kashish@svnit.ac.in",
      color: CYBER_YELLOW
    },
    {
      name: "Location",
      icon: MapPin,
      href: "#",
      color: NEON_GREEN
    }
  ]

  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "Events", href: "/events" },
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" }
  ]

  const eventInfo = [
    { label: "Theme", value: "Coachella Vibes" },
    { label: "Year", value: "2025" },
    { label: "Venue", value: "SVNIT Campus" }
  ]

  return (
    <>
      <style jsx>{`
        @keyframes glitchWave {
          0%, 100% {
            transform: translateX(0) skewX(0deg);
          }
          25% {
            transform: translateX(-2px) skewX(-2deg);
          }
          75% {
            transform: translateX(2px) skewX(2deg);
          }
        }
        
        @keyframes neonPulse {
          0%, 100% {
            text-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor;
          }
          50% {
            text-shadow: 0 0 20px currentColor, 0 0 30px currentColor, 0 0 40px currentColor, 0 0 50px currentColor;
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scanline {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
        
        .footer-animate {
          animation: slideUp 0.8s ease-out forwards;
        }
        
        .glitch-text:hover {
          animation: glitchWave 0.3s ease-in-out;
        }
        
        .neon-glow {
          animation: neonPulse 2s ease-in-out infinite;
        }
        
        .scanline-effect::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(transparent, ${CYBER_YELLOW}, transparent);
          animation: scanline 3s linear infinite;
          opacity: 0.3;
        }
        
        .cyber-border {
          position: relative;
          clip-path: polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px);
        }
        
        .link-item {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .link-item:hover {
          transform: translateX(8px);
        }
      `}</style>

      <footer className="relative bg-black text-white overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(${CYBER_YELLOW}22 1px, transparent 1px),
              linear-gradient(90deg, ${CYBER_YELLOW}22 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }} />
        </div>

        {/* Scanline Effect */}
        <div className="scanline-effect absolute inset-0 pointer-events-none" />

        {/* Top Border with Glow */}
        <div 
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            background: `linear-gradient(90deg, transparent, ${CYBER_YELLOW}, ${NEON_GREEN}, ${CYBER_YELLOW}, transparent)`,
            boxShadow: `0 0 20px ${CYBER_YELLOW}, 0 0 40px ${NEON_GREEN}`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <div className="footer-animate space-y-6" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center gap-3">
                <img 
                  src="/Kashish-Logo.png" 
                  alt="Kashish Logo"
                  className="rounded-full"
                  style={{
                    width: '60px',
                    height: '60px',
                    objectFit: 'cover',
                    filter: 'drop-shadow(0 0 15px rgba(255, 216, 0, 0.6))',
                  }}
                />
                <div>
                  <h3 
                    className="text-3xl font-bold neon-glow"
                    style={{ color: CYBER_YELLOW }}
                  >
                    KASHISH
                  </h3>
                  <p className="text-sm" style={{ color: NEON_GREEN }}>2K25</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Experience the ultimate fresher's party with Coachella vibes meets cyberpunk energy. 
                Where music, lights, and memories collide.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Music className="w-4 h-4" style={{ color: CYBER_YELLOW }} />
                <span className="text-gray-400">Coachella Theme Festival</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-animate" style={{ animationDelay: '0.2s' }}>
              <h4 
                className="text-lg font-bold mb-6 uppercase tracking-wider"
                style={{ 
                  color: CYBER_YELLOW,
                  textShadow: `0 0 10px ${CYBER_YELLOW}`,
                }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="link-item flex items-center gap-2 text-gray-400 hover:text-white group"
                      onMouseEnter={() => setHoveredLink(link.label)}
                      onMouseLeave={() => setHoveredLink(null)}
                    >
                      <span 
                        className="w-0 h-px transition-all duration-300 group-hover:w-4"
                        style={{ 
                          backgroundColor: hoveredLink === link.label ? CYBER_YELLOW : 'transparent' 
                        }}
                      />
                      <span className="glitch-text">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Event Info */}
            <div className="footer-animate" style={{ animationDelay: '0.3s' }}>
              <h4 
                className="text-lg font-bold mb-6 uppercase tracking-wider"
                style={{ 
                  color: NEON_GREEN,
                  textShadow: `0 0 10px ${NEON_GREEN}`,
                }}
              >
                Event Info
              </h4>
              <ul className="space-y-4">
                {eventInfo.map((info, idx) => (
                  <li key={idx} className="space-y-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{info.label}</p>
                    <p className="text-white font-semibold">{info.value}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Section */}
            <div className="footer-animate" style={{ animationDelay: '0.4s' }}>
              <h4 
                className="text-lg font-bold mb-6 uppercase tracking-wider"
                style={{ 
                  color: CYBER_YELLOW,
                  textShadow: `0 0 10px ${CYBER_YELLOW}`,
                }}
              >
                Connect
              </h4>
              <div className="space-y-4">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : '_self'}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : ''}
                      className="flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300 group"
                    >
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, ${social.color}22, transparent)`,
                          border: `1px solid ${social.color}44`,
                        }}
                      >
                        <Icon 
                          className="w-5 h-5 transition-colors duration-300" 
                          style={{ color: social.color }}
                        />
                      </div>
                      <span className="glitch-text">{social.name}</span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div 
            className="cyber-border pt-8 mt-8 relative"
            style={{
              borderTop: `1px solid ${CYBER_YELLOW}33`,
            }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Calendar className="w-4 h-4" style={{ color: CYBER_YELLOW }} />
                <span>© 2025 Kashish SVNIT. All Rights Reserved.</span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <a 
                  href="#privacy" 
                  className="text-gray-500 hover:text-white transition-colors glitch-text"
                >
                  Privacy Policy
                </a>
                <a 
                  href="#terms" 
                  className="text-gray-500 hover:text-white transition-colors glitch-text"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>

          {/* Decorative Corner Elements */}
          <div 
            className="absolute bottom-0 right-0 w-32 h-32 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at bottom right, ${CYBER_YELLOW}, transparent 70%)`,
            }}
          />
          <div 
            className="absolute top-0 left-0 w-32 h-32 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at top left, ${NEON_GREEN}, transparent 70%)`,
            }}
          />
        </div>
      </footer>
    </>
  )
}