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
      {/* Floating Glass Pill - Only Page Names */}
      <nav className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black/40 backdrop-blur-xl backdrop-saturate-150 border border-white/20 shadow-2xl shadow-black/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="px-2.5 sm:px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-zinc-200 hover:text-white rounded-full transition-all hover:bg-white/15 whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
