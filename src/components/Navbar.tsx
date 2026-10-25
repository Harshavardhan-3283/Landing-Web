import React, { useState, useEffect, useRef } from 'react';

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
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveSection(href);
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
        const viewThreshold = 200; // Trigger line from viewport top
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
      // Hide navbar options while scrolling
      setIsScrolling(true);

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Reappear immediately once scrolling stops
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 140);

      updateNavState();
    };

    const handleScrollEnd = () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      setIsScrolling(false);
      updateNavState();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    updateNavState();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]">
      {/* Page Headings Only - Disappears during scroll, reappears immediately when scroll stops */}
      <nav
        className={`flex items-center gap-3 sm:gap-6 px-3 py-1.5 transition-all duration-150 ease-out ${
          isScrolling
            ? 'opacity-0 -translate-y-2 pointer-events-none'
            : 'opacity-100 translate-y-0 pointer-events-auto'
        }`}
      >
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.href;
          return (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`relative py-1 text-xs sm:text-sm tracking-tight transition-all duration-200 whitespace-nowrap cursor-pointer select-none ${
                isActive ? 'font-bold' : 'font-medium'
              } ${
                isDarkSection
                  ? isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-white'
                  : isActive
                  ? 'text-black'
                  : 'text-zinc-500 hover:text-black'
              }`}
            >
              <span>{link.label}</span>
              {/* Active Underline Indicator */}
              <span
                className={`absolute -bottom-0.5 left-0 right-0 h-[2.5px] rounded-full transition-all duration-200 origin-center ${
                  isActive
                    ? isDarkSection
                      ? 'bg-white opacity-100 scale-x-100'
                      : 'bg-black opacity-100 scale-x-100'
                    : 'opacity-0 scale-x-0'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </header>
  );
};
