import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenDemo?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Problem & Solution', href: '#problem-solution' },
    { label: 'Industries', href: '#industries' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#demo-form' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4 pointer-events-none">
      {/* Floating Black Card Navigation Bar */}
      <div className="pointer-events-auto relative flex items-center justify-between gap-3 sm:gap-6 bg-black/95 backdrop-blur-md border border-white/20 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 shadow-2xl shadow-black/70">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 rounded-lg shrink-0"
          aria-label="DevDoes AI Calling CRM Home"
        >
          <BrandLogo size="sm" variant="light" />
        </a>

        {/* Vertical Divider */}
        <div className="hidden sm:block w-px h-4 bg-white/20" />

        {/* Desktop Navigation Links */}
        <nav className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white rounded-full transition-colors hover:bg-white/10 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden p-1.5 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Floating Dropdown Menu Card */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto sm:hidden mt-2 bg-black/95 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-2xl shadow-black/70 animate-in fade-in zoom-in-95 duration-150">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors text-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
};
