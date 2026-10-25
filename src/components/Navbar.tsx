import React, { useState, useEffect, useRef } from 'react';

interface NavbarProps {
  onOpenDemo?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Problem & Solution', href: '#problem-solution' },
    { label: 'Industries', href: '#industries' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#demo-form' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const checkDarkSection = () => {
      const darkSections = ['#problem-solution', '#faqs', 'footer'];
      const scrollPos = window.scrollY + 40;
      let inDark = false;
      for (const sel of darkSections) {
        const el = document.querySelector(sel);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const bottom = top + rect.height;
          if (scrollPos >= top && scrollPos < bottom) {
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

      checkDarkSection();
    };

    const handleScrollEnd = () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      setIsScrolling(false);
      checkDarkSection();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    checkDarkSection();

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
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className={`text-xs sm:text-sm font-bold tracking-tight transition-colors duration-200 whitespace-nowrap cursor-pointer select-none ${
              isDarkSection
                ? 'text-white hover:text-zinc-300'
                : 'text-black hover:text-zinc-600'
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
