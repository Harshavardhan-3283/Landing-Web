import React from 'react';

interface NavbarProps {
  onOpenDemo?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Problem & Solution', href: '#problem-solution' },
    { label: 'Industries', href: '#industries' },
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

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]">
      {/* Liquid Glass Capsule Container */}
      <nav className="liquid-glass-nav overflow-hidden flex items-center gap-0.5 sm:gap-1.5 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full">
        {/* Subtle Bottom Bounce Highlight */}
        <div className="absolute bottom-0 inset-x-8 sm:inset-x-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

        {/* Navigation Page Links (Pure Typography - No Individual Boxes/Pills) */}
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="relative z-10 px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-200 tracking-normal whitespace-nowrap cursor-pointer select-none"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
