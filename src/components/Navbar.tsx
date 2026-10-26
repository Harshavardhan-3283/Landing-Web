import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, LogIn } from 'lucide-react';
import { getLoginUrl, getSignupUrl } from '../utils/aiToolUrls';

interface NavbarProps {
  onOpenDemo?: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Problem & Solution', href: '#problem-solution' },
  { label: 'Industries', href: '#industries' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#demo-form' },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const [activeSection, setActiveSection] = useState<string>('#hero');
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveSection(href);
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const updateNavState = () => {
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
      const darkSections = ['#problem-solution', '#faqs', 'footer'];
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
    updateNavState();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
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
            const isActive = activeSection === link.href;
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

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl bg-zinc-950/95 border border-white/15 text-white backdrop-blur-xl shadow-2xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`block px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  activeSection === link.href ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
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
