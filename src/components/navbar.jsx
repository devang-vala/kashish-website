"use client"
import { useEffect, useMemo, useRef, useState } from "react"

const CYBER_YELLOW = "#FFD800"

const DEFAULT_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Login", href: "/login", isButton: true },
]

export default function Navbar({
  links = DEFAULT_LINKS,
  logoSrc,
  onLogoClick,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState("")

  const observerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = typeof window !== "undefined" ? window.scrollY : 0
      setScrolled(y > 8)
      setIsVisible(y > 100) // Navbar becomes visible after scrolling 100px
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const sectionIds = useMemo(
    () => links.map((l) => (l.href?.startsWith("#") ? l.href.replace("#", "") : null)).filter(Boolean),
    [links],
  )

  useEffect(() => {
    if (!sectionIds.length) return
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const handleIntersect = (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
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

  const headerBg = scrolled ? "bg-[rgba(0,0,0,0.85)] backdrop-blur-[12px]" : "bg-[rgba(0,0,0,0.6)] backdrop-blur-[8px]"

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50",
        "border-b border-white/10",
        headerBg,
        "transition-transform duration-300 ease-out",
        isVisible ? "translate-y-0" : "-translate-y-full"
      ].join(" ")}
      style={{
        fontFamily: "var(--font-myfont)",
        "--cp-yellow": CYBER_YELLOW,
        "--cp-white": "#ffffff",
      }}
      aria-label="Site header"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
        <div className="flex h-20 sm:h-24 md:h-28 lg:h-32 xl:h-36 items-center justify-between">
          {/* Logo */}
          <button
            onClick={onLogoClick}
            aria-label="Go to home"
            className="flex items-center gap-2 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))] rounded-md shrink-0"
          >
            <div className="relative flex items-center justify-center h-16 sm:h-20 md:h-20 lg:h-22 xl:h-24">
              <span 
                className="font-bold tracking-wider relative z-10"
                style={{
                  color: '#ffffff',
                  textShadow: '2px 2px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000',
                  fontFamily: 'var(--font-myfont)',
                  letterSpacing: '0.05em',
                  fontSize: 'clamp(2rem, 5vw, 5rem)',
                  lineHeight: '1'
                }}
              >
                Kashish
              </span>
              <span 
                className="font-bold absolute z-20"
                style={{
                  color: '#9ACD32',
                  textShadow: '3px 3px 0px #FFD700, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000',
                  fontFamily: '"Brush Script MT", "Brush Script Std", cursive',
                  fontStyle: 'italic',
                  letterSpacing: '0.1em',
                  fontSize: 'clamp(1.8rem, 4.5vw, 4.5rem)',
                  lineHeight: '1',
                  left: '45%',
                  top: 'clamp(20px, 5vw, 45px)',
                  transform: 'translateX(-50%) skewX(-5deg)'
                }}
              >
                2k25  
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center justify-end">
            <div
              className="relative flex items-stretch pl-0 pr-0 py-0 backdrop-blur-[3px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(95,96,38,0.88) 0%, rgba(48,39,24,0.88) 50%, rgba(86,78,34,0.88) 100%)",
                borderTop: "1px solid rgba(255,216,0,0.9)",
                borderBottom: "1px solid rgba(255,216,0,0.9)",
                clipPath: "polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%, 0 15px)",
              }}
            >
              {links.map((item, idx) => {
                const isActive = item.href?.startsWith("#") && activeId && activeId === item.href.slice(1)
                
                if (item.isButton) {
                  return (
                    <div key={item.label} className="relative flex items-stretch">
                      {/* Separator line before button */}
                      <div
                        className="w-[1px] bg-black self-stretch"
                        style={{ height: '100%' }}
                      />
                      <button
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={[
                          "inline-flex items-center justify-center px-4 sm:px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-semibold uppercase",
                          "transition-none duration-0 ease-linear",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))]",
                          "text-black relative whitespace-nowrap",
                        ].join(" ")}
                        style={{
                          backgroundColor: "var(--cp-yellow)",
                          clipPath: "polygon(0 0, 100% 0, calc(100% + 15px) 100%, 0 100%)",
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
                      "text-[color:var(--cp-white)] hover:bg-[color:var(--cp-yellow)] hover:text-black",
                      "border-r border-white/20",
                      "transition-none duration-0 ease-linear",
                    ].join(" ")}
                    style={{
                      "--cp-yellow": CYBER_YELLOW,
                      "--cp-white": "#ffffff",
                    }}
                  >
                    <span>{item.label}</span>
                  </a>
                )
              })}
            </div>
          </nav>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))]"
            >
              <span className="sr-only">Open menu</span>
              <svg
                className="h-6 w-6 text-white"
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
          "transition-[max-height,opacity] duration-300 ease-out overflow-hidden",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="px-3 sm:px-4 pb-4">
          <div className="rounded-md p-2 backdrop-blur-md border border-white/10 bg-black/40">
            {links.map((item) => {
              const isActive = item.href?.startsWith("#") && activeId && activeId === item.href.slice(1)
              const common =
                "flex w-full items-center justify-between rounded-sm px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base uppercase tracking-wide"
              if (item.isButton) {
                return (
                  <button
                    key={item.label}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={[
                      common,
                      "mt-2",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(var(--color-ring))]",
                      "transition-none duration-0 ease-linear",
                    ].join(" ")}
                    style={{
                      color: "black",
                      backgroundColor: "var(--cp-yellow)",
                      clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)",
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
                    "hover:bg-[color:var(--cp-yellow)] hover:text-black",
                    isActive ? "border-l-2" : "border-l-2 border-transparent",
                    "transition-none duration-0 ease-linear",
                  ].join(" ")}
                  style={{
                    "--cp-yellow": CYBER_YELLOW,
                    "--cp-white": "#ffffff",
                    borderColor: isActive ? "var(--cp-yellow)" : "transparent",
                  }}
                >
                  <span>{item.label}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </header>
  )
}