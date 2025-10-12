"use client";
import { Heart, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="relative text-white z-20 mt-0 overflow-hidden min-h-[500px] w-full flex items-end"
      style={{
        background: "linear-gradient(to bottom, #000000, #431d56, #7b3579)"
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 pt-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Kashish 2025
            </h3>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              SVNIT Surat's most awaited Fresher's Party celebrating new beginnings, 
              music, dance, and unforgettable memories.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4" style={{ fontFamily: 'var(--font-sans)' }}>
              Event Details
            </h4>
            <ul className="space-y-2 text-sm sm:text-base text-white/90">
              <li className="flex items-center justify-center gap-2">
                <MapPin size={16} />
                <span>SVNIT, Surat, Gujarat</span>
              </li>
              <li className="flex items-center justify-center gap-2">
                <Mail size={16} />
                <a href="mailto:kashish@svnit.ac.in" className="hover:text-white/70 transition-colors">
                  kashish@svnit.ac.in
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="text-center md:text-right">
            <h4 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4" style={{ fontFamily: 'var(--font-sans)' }}>
              Connect With Us
            </h4>
            <div className="flex justify-center md:justify-end gap-4">
              <a
                href="https://www.instagram.com/kashish.svnit/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 p-2.5 sm:p-3 rounded-full transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 p-2.5 sm:p-3 rounded-full transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 p-2.5 sm:p-3 rounded-full transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-white/20 text-center">
          <p className="text-xs sm:text-sm text-white/80 flex items-center justify-center gap-1 flex-wrap">
            <span>Made with</span>
            <Heart size={14} className="text-red-400 fill-red-400 animate-pulse" />
            <span>by SVNIT Student Council</span>
          </p>
          <p className="text-xs sm:text-sm text-white/70 mt-2">
            © {currentYear} Kashish SVNIT. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
