"use client"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const CYBER_PINK = "#FF66CC"
const CYBER_YELLOW = "#fcc700"

export default function ProfilePage() {
  const { user, logout, loading } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) router.push("/login")
    if (!loading) setIsLoading(false)
  }, [user, loading, router])

  if (isLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30]">
        <div className="relative">
          <div 
            className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: `${CYBER_PINK} transparent transparent transparent` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="w-12 h-12 border-4 border-b-transparent rounded-full animate-spin"
              style={{ 
                borderColor: `transparent transparent ${CYBER_PINK} transparent`,
                animationDirection: 'reverse',
                animationDuration: '0.8s'
              }}
            />
          </div>
        </div>
      </div>
    )
  }

  if (!user) return null

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/login-background.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>

      {/* Profile Container */}
      <div className="relative z-10 w-full max-w-2xl mx-4 my-12">
        {/* Back Button */}
        <button
          onClick={() => router.push("/")}
          className="mb-6 flex items-center gap-2 text-cyan-400 hover:text-yellow-400 transition-all duration-300 group"
          style={{ fontFamily: 'var(--font-myfont)' }}
        >
          <svg 
            className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="uppercase tracking-wide text-sm">Back to Home</span>
        </button>

        <div className="backdrop-blur-sm bg-black/60 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8 relative">
          {/* Decorative Corner Elements */}
          <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
          <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>

          {/* Header */}
          <div className="mb-8">
            <h1 
              className="text-4xl font-bold mb-2 tracking-wider" 
              style={{ 
                fontFamily: 'var(--font-myfont)',
                color: CYBER_YELLOW,
                WebkitTextFillColor: CYBER_YELLOW,
                textFillColor: CYBER_YELLOW
              }}
            > 
              User Profile
            </h1>
            <div className="h-1 w-24 bg-yellow-400"></div>
          </div>

          {/* Profile Picture and Basic Info */}
          <div className="mb-8 flex flex-col sm:flex-row items-center gap-6">
            {/* Profile Picture */}
            <div className="relative shrink-0">
              <div 
                className="w-32 h-32 rounded-full overflow-hidden border-4 border-cyan-400/50 shadow-lg shadow-cyan-400/30"
              >
                <img 
                  src={user.photoURL || "/default-avatar.png"} 
                  alt={user.displayName || "User"}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Verified Badge */}
              <div 
                className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center border-2 border-yellow-400 bg-black/80"
              >
                <svg className="w-5 h-5" fill={CYBER_YELLOW} viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            {/* User Name */}
            <div className="flex-1 flex items-center text-center sm:text-left">
              <h2 
                className="text-2xl sm:text-3xl font-bold text-cyan-400 uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-myfont)' }}
              >
                {user.displayName || "User"}
              </h2>
            </div>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyan-500/30"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-black/60 text-cyan-400 text-sm uppercase tracking-wider" style={{ fontFamily: 'var(--font-myfont)' }}>
                Account Details
              </span>
            </div>
          </div>

          {/* Account Information */}
          <div className="space-y-6 mb-8">
            {/* Display Name */}
            <div>
              <label className="block text-cyan-400 text-sm mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-myfont)' }}>
                Name
              </label>
              <div className="px-4 py-3 bg-black/50 border border-cyan-500/50 text-white" style={{ fontFamily: 'var(--font-myfont)' }}>
                {user.displayName || "Not set"}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyan-500/30"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-black/60 text-cyan-400 text-sm uppercase tracking-wider" style={{ fontFamily: 'var(--font-myfont)' }}>
                Actions
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="relative w-full bg-yellow-400 text-black font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-400/50 group overflow-hidden"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)',
              fontFamily: 'var(--font-myfont)'
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </span>
            <div className="absolute inset-0 bg-yellow-300 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </button>

          {/* Footer Text */}
          <p className="mt-6 text-center text-gray-400 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
            Keep your account information secure
          </p>
        </div>
      </div>
    </div>
  )
}