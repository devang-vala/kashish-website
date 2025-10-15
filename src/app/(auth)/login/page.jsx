"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import EventTagline from "@/components/EventTagline";

export default function LoginPage() {
  const { sendOtp, verifyOtpLink, googleLogin, user } = useAuth();
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) window.location.href = "/profile";
  }, [user]);

  useEffect(() => {
    verifyOtpLink();
  }, [verifyOtpLink]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendOtp(email);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/login-background.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Login Container */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="backdrop-blur-sm bg-black/60 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-myfont text-yellow-400 mb-2 tracking-wider"> 
              Hola Freshers!
            </h1>
            <div className="h-1 w-20 bg-yellow-400 mb-4"></div>
            
            {/* Event Tagline Component */}
            <EventTagline 
              texts={[
                "Registration Open",
                "Join the Fun",
                "Be Part of Kashish",
                "Experience Magic",
                "Create Memories"
              ]}
              autoRotate={true}
              rotationInterval={2000}
              className="mb-2"
              style={{
                transform: 'scale(0.85)'
              }}
            />
          </div>

          {/* Email Registration */}
          <div className="mb-6">
            <div className="mb-6">
              <label className="block text-cyan-400 font-biotrons text-4xl  mb-2 uppercase tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="u25XXXXX@XXX.svnit.ac.in"
                required
                className="w-full px-4 py-3 bg-black/50 border border-cyan-500/50 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>

            {/* Cyberpunk Style Button with Cut Edge */}
            <button
              onClick={handleSubmit}
              className="relative w-full bg-yellow-400 text-black font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-400/50 group overflow-hidden"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)'
              }}
            >
              <span className="relative z-10" style={{ fontFamily: 'var(--font-myfont)' }}>Send Verification Link</span>
              <div className="absolute inset-0 bg-yellow-300 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyan-500/30"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-black/60 text-cyan-400 text-sm uppercase tracking-wider">
                Or
              </span>
            </div>
          </div>

          {/* Google Login Button */}
          <button
            onClick={googleLogin}
            className="relative w-full bg-black/50 border-2 border-cyan-400/50 text-cyan-400 font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/50 group"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)'
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2" style={{ fontFamily: 'var(--font-myfont)' }}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Login with Google
            </span>
          </button>

          {/* Footer Text */}
          <p className="mt-6 text-center text-gray-400 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
            Access restricted to authorized users only
          </p>
        </div>

        {/* Decorative Corner Elements */}
        <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
      </div>

      {/* Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>
    </div>
  );
}