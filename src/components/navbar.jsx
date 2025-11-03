"use client"
import { useEffect, useMemo, useRef, useState } from "react"
import { useAuth } from "@/context/AuthContext" // Import useAuth

const CYBER_PINK = "#FF66CC" //pink-magenta color

const DEFAULT_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Login", href: "/login", isButton: true },
]

export default function Navbar({
  links = DEFAULT_LINKS,
  logoSrc,
  onLogoClick,
}) {
  const { user, logout } = useAuth() // Get user and logout from context
  const [scrolled, setScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [activeId, setActiveId] = useState("")
  const [isMobile, setIsMobile] = useState(false)

  const observerRef = useRef(null)
  const dropdownRef = useRef(null)

  // Detect mobile screen width
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Scroll visibility for desktop only
  useEffect(() => {
    const onScroll = () => {
      const y = typeof window !== "undefined" ? window.scrollY : 0
      setScrolled(y > 8)
      if (y > 100 && !isVisible) {
        setIsVisible(true)
        setHasAnimated(true)
      } else if (y <= 100) {
        setIsVisible(false)
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [isVisible])

  const sectionIds = useMemo(
    () =>
      links
        .map((l) => (l.href?.startsWith("#") ? l.href.replace("#", "") : null))
        .filter(Boolean),
    [links],
  )

  useEffect(() => {
    if (!sectionIds.length) return
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const handleIntersect = (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]) {
        setActiveId(visible[0].target.id)
      }
    }

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: "0px 0px -50% 0px",
      threshold: [0.25, 0.5, 0.75, 1],
    })
    observerRef.current = observer
    sections.forEach((s) => observer.observe(s))
    return () => {
      sections.forEach((s) => observer.unobserve(s))
      observer.disconnect()
    }
  }, [sectionIds])

  const handleNavClick = (e, href) => {
    if (!href) return
    if (href.startsWith("#")) {
      e.preventDefault()
      const id = href.slice(1)
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
        setMobileOpen(false)
      }
    } else {
      location.href = href
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      setProfileOpen(false)
      setMobileOpen(false)
      location.href = "/"
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  // Filter out login button if user is logged in
  const filteredLinks = links.filter(link => !link.isButton || !user)

  return (
    <>
      <style jsx>{`
        @keyframes slideDownFade {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }
          60% {
            transform: translateY(8px);
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        
        @keyframes glowPulse {
          0%, 100% {
            filter: drop-shadow(0 0 5px rgba(255, 102, 204, 0.2));
          }
          50% {
            filter: drop-shadow(0 0 10px rgba(255, 102, 204, 0.4));
          }
        }
        
        @keyframes dropdownSlide {
          0% {
            opacity: 0;
            transform: translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .navbar-enter {
          animation: slideDownFade 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        
        .navbar-bg {
          background: linear-gradient(
            135deg,
            rgba(10, 4, 20, 0.95) 0%,
            rgba(25, 10, 30, 0.92) 25%,
            rgba(40, 8, 60, 0.90) 50%,
            rgba(25, 10, 30, 0.92) 75%,
            rgba(10, 4, 20, 0.95) 100%
          );
          background-size: 200% 200%;
          animation: shimmer 3s ease-in-out infinite;
        }
        
        .navbar-glow {
          animation: glowPulse 2s ease-in-out infinite;
        }
        
        .nav-item-stagger {
          opacity: 0;
          transform: translateY(-20px);
          animation: fadeInDown 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        
        @keyframes fadeInDown {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .nav-item-stagger:nth-child(1) { animation-delay: 0.1s; }
        .nav-item-stagger:nth-child(2) { animation-delay: 0.2s; }
        .nav-item-stagger:nth-child(3) { animation-delay: 0.3s; }
        .nav-item-stagger:nth-child(4) { animation-delay: 0.4s; }
        
        .dropdown-enter {
          animation: dropdownSlide 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
      
      <header
        className={[
          "fixed inset-x-0 top-0 z-50",
          "transition-all duration-300",
          (!scrolled || isMobile || isVisible)
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0",
          hasAnimated && isVisible ? "navbar-enter navbar-glow" : "",
        ].join(" ")}
        style={{
          fontFamily: "var(--font-myfont)",
          "--cp-pink": CYBER_PINK,
          "--cp-white": "#ffffff",
        }}
        aria-label="Site header"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
          <div className="flex h-20 sm:h-24 md:h-28 lg:h-32 xl:h-36 items-center justify-between">
            {/* Logo (visible only at the top) */}
            {!scrolled ? (
              <button
                onClick={onLogoClick}
                aria-label="Go to home"
                className="flex items-center gap-2 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))] rounded-md shrink-0 transition-transform hover:scale-105 duration-300"
              >
                <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20">
                  <img 
                    src="https://res.cloudinary.com/djzfppr3j/image/upload/v1761978883/Kashish-Logo_hto4kx.png" 
                    alt="Kashish 2k25 Logo"
                    className="rounded-full w-16 h-16 sm:w-20 sm:h-20 object-cover"
                    style={{
                      filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.5)) drop-shadow(0 0 15px rgba(255, 102, 204, 0.6))',
                    }}
                  />
                </div>
              </button>
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20" aria-hidden="true" />
            )}

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center justify-end gap-4">
              <div
                className="relative flex items-stretch pl-0 pr-0 py-0 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(40,16,56,0.88) 0%, rgba(48,24,72,0.88) 50%, rgba(64,20,88,0.88) 100%)",
                  borderTop: "1px solid rgba(255,102,204,0.95)",
                  borderBottom: "1px solid rgba(255,102,204,0.95)",
                  clipPath: "polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%, 0 15px)",
                }}
              >
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255, 102, 204, 0.14), transparent)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 3s ease-in-out infinite',
                  }}
                />
                
                {filteredLinks.map((item, idx) => {
                  const isActive = item.href?.startsWith("#") && activeId && activeId === item.href.slice(1)
                  
                  if (item.isButton) {
                    return (
                      <div key={item.label} className={`relative flex items-stretch ${hasAnimated && isVisible ? 'nav-item-stagger' : ''}`}>
                        <div className="w-[1px] bg-black self-stretch" style={{ height: '100%' }} />
                        <button
                          onClick={(e) => handleNavClick(e, item.href)}
                          className={[
                            "inline-flex items-center justify-center px-4 sm:px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-semibold uppercase",
                            "transition-all duration-300 ease-out",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))]",
                            "text-black relative whitespace-nowrap",
                            "hover:brightness-110 hover:scale-105",
                          ].join(" ")}
                          style={{
                            backgroundColor: "var(--cp-pink)",
                            clipPath: "polygon(0 0, 100% 0, calc(100% + 15px) 100%, 0 100%)",
                            boxShadow: '0 0 20px rgba(255, 102, 204, 0.45)',
                          }}
                        >
                          {item.label}
                        </button>
                      </div>
                    )
                  }
                  
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={[
                        "relative inline-flex items-center px-4 sm:px-6 md:px-8 py-3 md:py-4 text-sm md:text-base tracking-wide uppercase whitespace-nowrap",
                        "text-[color:var(--cp-white)] hover:bg-[color:var(--cp-pink)] hover:text-black",
                        "border-r border-white/20",
                        "transition-all duration-300 ease-out",
                        "hover:scale-105",
                        hasAnimated && isVisible ? 'nav-item-stagger' : '',
                      ].join(" ")}
                      style={{
                        "--cp-pink": CYBER_PINK,
                        "--cp-white": "#ffffff",
                      }}
                    >
                      <span>{item.label}</span>
                      <span 
                        className="absolute bottom-0 left-0 w-0 h-0.5 bg-[color:var(--cp-pink)] transition-all duration-300 group-hover:w-full"
                        style={{ background: 'var(--cp-pink)' }}
                      />
                    </a>
                  )
                })}
              </div>

              {/* User Profile Icon (Desktop) */}
              {user && (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="relative flex items-center justify-center w-12 h-12 rounded-full overflow-hidden border-2 border-transparent hover:border-[color:var(--cp-pink)] transition-all duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))]"
                    style={{
                      filter: 'drop-shadow(0 0 8px rgba(255, 102, 204, 0.4))',
                    }}
                    aria-label="User menu"
                    aria-expanded={profileOpen}
                  >
                    <img 
                      src={user.photoURL || "https://res.cloudinary.com/dsh447lvk/image/upload/v1760970828/male_luwoqd.png"} 
                      alt={user.displayName || "User"}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {profileOpen && (
                    <div 
                      className="dropdown-enter absolute right-0 mt-3 w-56 rounded-md overflow-hidden border border-[color:var(--cp-pink)] shadow-lg"
                      style={{
                        background: 'linear-gradient(135deg, rgba(10,4,20,0.98) 0%, rgba(40,12,48,0.98) 50%, rgba(10,4,20,0.98) 100%)',
                        boxShadow: '0 0 20px rgba(255, 102, 204, 0.3)',
                      }}
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <p className="text-sm font-medium text-white truncate">{user.displayName}</p>
                      </div>
                      
                      <div className="py-1">
                        <a
                          href="/profile"
                          className="block px-4 py-2.5 text-sm text-white hover:bg-[color:var(--cp-pink)] hover:text-black transition-all duration-200 uppercase tracking-wide"
                          onClick={() => setProfileOpen(false)}
                        >
                          Profile
                        </a>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2.5 text-sm text-white hover:bg-[color:var(--cp-pink)] hover:text-black transition-all duration-200 uppercase tracking-wide"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </nav>

            {/* Mobile Hamburger */}
            <div className="md:hidden flex items-center gap-3">
              {/* User Profile Icon (Mobile) */}
              {user && (
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="relative flex items-center justify-center w-10 h-10 rounded-full overflow-hidden border-2 border-transparent hover:border-[color:var(--cp-pink)] transition-all duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))]"
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(255, 102, 204, 0.4))',
                  }}
                  aria-label="User menu"
                >
                  <img 
                    src={user.photoURL || "https://res.cloudinary.com/dsh447lvk/image/upload/v1760970828/male_luwoqd.png"} 
                    alt={user.displayName || "User"}
                    className="w-full h-full object-cover"
                  />
                </button>
              )}

              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label="Toggle navigation"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))] transition-transform hover:scale-110 duration-300"
              >
                <span className="sr-only">Open menu</span>
                <svg
                  className="h-6 w-6 text-white transition-transform duration-300"
                  style={{
                    transform: mobileOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                  }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {mobileOpen ? (
                    <path d="M18 6L6 18M6 6l12 12" />
                  ) : (
                    <>
                      <path d="M3 6h18" />
                      <path d="M3 12h18" />
                      <path d="M3 18h18" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <div
          id="mobile-menu"
          className={[
            "md:hidden",
            "transition-all duration-500 ease-out overflow-hidden",
            mobileOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <div className="px-3 sm:px-4 pb-4">
            <div 
              className="rounded-md p-2 border border-white/10 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(10,4,20,0.75) 0%, rgba(40,12,48,0.6) 50%, rgba(10,4,20,0.75) 100%)',
              }}
            >
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(45deg, transparent, rgba(255, 102, 204, 0.06), transparent)',
                  backgroundSize: '200% 200%',
                  animation: 'shimmer 3s ease-in-out infinite',
                }}
              />
              
              {/* User Info (Mobile) */}
              {user && (
                <div className="px-3 sm:px-4 py-3 mb-2 border-b border-white/10 relative z-10">
                  <div className="flex items-center gap-3">
                    <img 
                      src={user.photoURL || "https://res.cloudinary.com/dsh447lvk/image/upload/v1760970828/male_luwoqd.png"} 
                      alt={user.displayName || "User"}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[color:var(--cp-pink)]"
                      style={{
                        filter: 'drop-shadow(0 0 6px rgba(255, 102, 204, 0.4))',
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{user.displayName}</p>
                    </div>
                  </div>
                </div>
              )}

              {filteredLinks.map((item, idx) => {
                const isActive = item.href?.startsWith("#") && activeId && activeId === item.href.slice(1)
                const common =
                  "flex w-full items-center justify-between rounded-sm px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base uppercase tracking-wide relative z-10"
                if (item.isButton) {
                  return (
                    <button
                      key={item.label}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={[
                        common,
                        "mt-2",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))]",
                        "transition-all duration-300 ease-out",
                        "hover:scale-105 hover:brightness-110",
                      ].join(" ")}
                      style={{
                        color: "black",
                        backgroundColor: "var(--cp-pink)",
                        clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)",
                        boxShadow: '0 0 14px rgba(255, 102, 204, 0.32)',
                        animationDelay: `${(idx + 1) * 0.1}s`,
                      }}
                    >
                      <span>{item.label}</span>
                    </button>
                  )
                }
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={[
                      common,
                      "text-[color:var(--cp-white)]",
                      "hover:bg-[color:var(--cp-pink)] hover:text-black",
                      isActive ? "border-l-2" : "border-l-2 border-transparent",
                      "transition-all duration-300 ease-out",
                      "hover:scale-105 hover:translate-x-1",
                    ].join(" ")}
                    style={{
                      "--cp-pink": CYBER_PINK,
                      "--cp-white": "#ffffff",
                      borderColor: isActive ? "var(--cp-pink)" : "transparent",
                      animationDelay: `${(idx + 1) * 0.1}s`,
                    }}
                  >
                    <span>{item.label}</span>
                  </a>
                )
              })}

              {/* Profile & Logout Links (Mobile) */}
              {user && (
                <>
                  <a
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className={[
                      "flex w-full items-center justify-between rounded-sm px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base uppercase tracking-wide relative z-10",
                      "text-[color:var(--cp-white)]",
                      "hover:bg-[color:var(--cp-pink)] hover:text-black",
                      "border-l-2 border-transparent",
                      "transition-all duration-300 ease-out",
                      "hover:scale-105 hover:translate-x-1",
                      "mt-2",
                    ].join(" ")}
                    style={{
                      "--cp-pink": CYBER_PINK,
                      "--cp-white": "#ffffff",
                    }}
                  >
                    <span>Profile</span>
                  </a>
                  <button
                    onClick={handleLogout}
                    className={[
                      "flex w-full items-center justify-between rounded-sm px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base uppercase tracking-wide relative z-10",
                      "text-[color:var(--cp-white)]",
                      "hover:bg-[color:var(--cp-pink)] hover:text-black",
                      "border-l-2 border-transparent",
                      "transition-all duration-300 ease-out",
                      "hover:scale-105 hover:translate-x-1",
                    ].join(" ")}
                    style={{
                      "--cp-pink": CYBER_PINK,
                      "--cp-white": "#ffffff",
                    }}
                  >
                    <span>Logout</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
