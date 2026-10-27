import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, LogIn, ChevronDown } from 'lucide-react';
import { getLoginUrl, getSignupUrl } from '../utils/aiToolUrls';
import { navigate } from '../utils/router';

interface NavbarProps {
  onOpenDemo?: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Platform', href: '#platform' },
  { label: 'Industries', href: '#industries' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#demo-form' },
];

const PLATFORM_GROUPS = [
  {
    category: 'HOW IT WORKS',
    options: [
      { label: 'Platform Overview', target: '/platform/overview' },
      { label: 'How AI Calling Works', target: '/platform/how-it-works' },
      { label: 'Inbound & Outbound Calling', target: '/platform/inbound-outbound' },
      { label: 'Lead-to-Appointment Workflow', target: '/platform/lead-to-appointment' },
    ],
  },
  {
    category: 'FEATURES',
    options: [
      { label: 'AI Agent Training', target: '/platform/ai-agent-training' },
      { label: 'Call History & Recordings', target: '/platform/call-history-recordings' },
      { label: 'Analytics & Reports', target: '/platform/analytics-reports' },
    ],
  },
  {
    category: 'INTEGRATIONS & MANAGEMENT',
    options: [
      { label: 'Website Form Integration', target: '/platform/website-form-integration' },
      { label: 'WhatsApp Follow-Ups', target: '/platform/whatsapp-follow-ups' },
      { label: 'Projects & Team Management', target: '/platform/projects-team-management' },
      { label: 'Usage & Billing', target: '/platform/usage-billing' },
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const [activeSection, setActiveSection] = useState<string>('#hero');
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const platformTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePlatformEnter = () => {
    if (platformTimeoutRef.current) clearTimeout(platformTimeoutRef.current);
    setPlatformOpen(true);
  };

  const handlePlatformLeave = () => {
    platformTimeoutRef.current = setTimeout(() => {
      setPlatformOpen(false);
    }, 180);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    setActiveSection(href);
    setMobileMenuOpen(false);
    setPlatformOpen(false);

    if (window.location.pathname !== '/') {
      navigate('/', href);
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/', href);
      }
    }
  };

  useEffect(() => {
    const updateNavState = () => {
      // If currently on any platform subpage, active section is Platform
      if (window.location.pathname.startsWith('/platform')) {
        setActiveSection('#platform');
        setIsDarkSection(false);
        return;
      }

      const scrollPos = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // 1. Determine active section based on scroll position
      if (scrollPos + windowHeight >= documentHeight - 80) {
        setActiveSection(NAV_LINKS[NAV_LINKS.length - 1].href);
      } else {
        const viewThreshold = 200;
        let currentActive = NAV_LINKS[0].href;
        for (const link of NAV_LINKS) {
          const el = document.querySelector(link.href);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= viewThreshold) {
              currentActive = link.href;
            }
          }
        }
        setActiveSection(currentActive);
      }

      // 2. Determine if navbar is over a dark section
      const darkSections = ['#platform', '#problem-solution', '#faqs', 'footer'];
      const checkPos = scrollPos + 40;
      let inDark = false;
      for (const sel of darkSections) {
        const el = document.querySelector(sel);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const bottom = top + rect.height;
          if (checkPos >= top && checkPos < bottom) {
            inDark = true;
            break;
          }
        }
      }
      setIsDarkSection(inDark);
    };

    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 140);
      updateNavState();
    };

    const handleScrollEnd = () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      setIsScrolling(false);
      updateNavState();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    window.addEventListener('popstate', updateNavState);
    window.addEventListener('app:navigate', updateNavState);
    updateNavState();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
      window.removeEventListener('popstate', updateNavState);
      window.removeEventListener('app:navigate', updateNavState);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[95vw] max-w-5xl">
      {/* Desktop & Tablet Floating Navbar */}
      <div
        className={`flex items-center justify-between px-4 py-2 rounded-full backdrop-blur-md transition-all duration-200 border ${
          isDarkSection
            ? 'bg-zinc-950/90 border-white/10 text-white shadow-sm'
            : 'bg-white/95 border-black/10 text-black shadow-sm'
        } ${isScrolling ? 'opacity-80 scale-[0.99]' : 'opacity-100 scale-100'}`}
      >
        {/* Section Links (hidden on small mobile, visible on sm and up) */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          {NAV_LINKS.map((link) => {
            const isPlatformSubpage = typeof window !== 'undefined' && window.location.pathname.startsWith('/platform');
            const isActive = isPlatformSubpage ? link.label === 'Platform' : activeSection === link.href;
            const isPlatform = link.label === 'Platform';

            if (isPlatform) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={handlePlatformEnter}
                  onMouseLeave={handlePlatformLeave}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      handleLinkClick(e, link.href);
                      setPlatformOpen((prev) => !prev);
                    }}
                    className={`relative py-1 flex items-center gap-1 text-xs lg:text-[13px] tracking-tight transition-all duration-200 whitespace-nowrap cursor-pointer select-none ${
                      isActive ? 'font-bold' : 'font-medium'
                    } ${
                      isDarkSection
                        ? isActive || platformOpen ? 'text-white' : 'text-zinc-400 hover:text-white'
                        : isActive || platformOpen ? 'text-black' : 'text-zinc-500 hover:text-black'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${platformOpen ? 'rotate-180' : ''}`} />
                    <span
                      className={`absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full transition-all duration-200 ${
                        isActive
                          ? isDarkSection ? 'bg-white scale-x-100' : 'bg-black scale-x-100'
                          : 'opacity-0 scale-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1 text-xs lg:text-[13px] tracking-tight transition-all duration-200 whitespace-nowrap cursor-pointer select-none ${
                  isActive ? 'font-bold' : 'font-medium'
                } ${
                  isDarkSection
                    ? isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                    : isActive ? 'text-black' : 'text-zinc-500 hover:text-black'
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full transition-all duration-200 ${
                    isActive
                      ? isDarkSection ? 'bg-white scale-x-100' : 'bg-black scale-x-100'
                      : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Brand / Logo Title on Mobile */}
        <div className="md:hidden font-black text-xs tracking-tight uppercase flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-zinc-400" />
          <span>DevDoes AI</span>
        </div>

        {/* CTA Action Buttons (Always Visible) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sign In / Login Button */}
          <a
            href={getLoginUrl()}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition ${
              isDarkSection
                ? 'text-zinc-300 hover:text-white hover:bg-white/10'
                : 'text-zinc-700 hover:text-black hover:bg-black/5'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign In</span>
            <span className="sm:hidden">Login</span>
          </a>

          {/* Get Started CTA Button */}
          <a
            href={getSignupUrl()}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition active:scale-[0.98] ${
              isDarkSection
                ? 'bg-white text-black hover:bg-zinc-200 shadow-sm'
                : 'bg-black text-white hover:bg-zinc-800 shadow-sm'
            }`}
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden p-1.5 rounded-full transition ${
              isDarkSection ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/5'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Platform Mega Menu Dropdown */}
      {platformOpen && (
        <div
          onMouseEnter={handlePlatformEnter}
          onMouseLeave={handlePlatformLeave}
          className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[92vw] max-w-3xl rounded-2xl bg-zinc-950 border border-zinc-800 text-white shadow-2xl p-6 animate-in fade-in slide-in-from-top-1 duration-150 z-50 select-none"
        >
          {/* Header inside popup matching reference: "Platform ^" */}
          <div className="flex items-center gap-1.5 pb-3 border-b border-zinc-800/80 mb-4 text-xs font-bold text-white">
            <span>Platform</span>
            <ChevronDown className="w-3.5 h-3.5 rotate-180 text-zinc-400" />
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-8">
            {PLATFORM_GROUPS.map((group) => (
              <div key={group.category} className="space-y-3">
                <div className="text-[11px] font-mono font-bold tracking-wider text-zinc-400 uppercase">
                  {group.category}
                </div>
                <ul className="space-y-2">
                  {group.options.map((option) => (
                    <li key={option.label}>
                      <a
                        href={option.target}
                        onClick={(e) => {
                          e.preventDefault();
                          setPlatformOpen(false);
                          navigate(option.target);
                        }}
                        className="block text-xs sm:text-[13px] text-zinc-300 hover:text-white hover:translate-x-0.5 transition-all duration-150 cursor-pointer"
                      >
                        {option.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl bg-zinc-950/95 border border-white/15 text-white backdrop-blur-xl shadow-2xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isPlatformSubpage = typeof window !== 'undefined' && window.location.pathname.startsWith('/platform');
              const isItemActive = isPlatformSubpage ? link.label === 'Platform' : activeSection === link.href;

              if (link.label === 'Platform') {
                return (
                  <div key={link.label} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setMobilePlatformOpen((prev) => !prev)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition ${
                        isItemActive ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobilePlatformOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {mobilePlatformOpen && (
                      <div className="pl-3 pr-1 py-2 space-y-3 bg-zinc-900/70 rounded-xl border border-white/10 my-1">
                        {PLATFORM_GROUPS.map((grp) => (
                          <div key={grp.category} className="space-y-1.5">
                            <div className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                              {grp.category}
                            </div>
                            <div className="space-y-1 pl-1">
                              {grp.options.map((opt) => (
                                <a
                                  key={opt.label}
                                  href={opt.target}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setMobileMenuOpen(false);
                                    navigate(opt.target);
                                  }}
                                  className="block py-1 text-xs text-zinc-300 hover:text-white"
                                >
                                  {opt.label}
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`block px-3 py-2 rounded-xl text-xs font-semibold transition ${
                    isItemActive ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-2">
            <a
              href={getLoginUrl()}
              className="py-2.5 px-3 rounded-xl text-center text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-white border border-white/10 flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5 text-zinc-400" />
              <span>Sign In</span>
            </a>
            <a
              href={getSignupUrl()}
              className="py-2.5 px-3 rounded-xl text-center text-xs font-bold bg-white hover:bg-zinc-200 text-black flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
