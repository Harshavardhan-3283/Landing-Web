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
      {/* Liquid Glass Capsule */}
      <nav className="relative overflow-hidden flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-neutral-950/50 backdrop-blur-2xl backdrop-saturate-200 border border-white/25 border-t-white/60 border-b-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_2px_rgba(255,255,255,0.5),inset_0_-1px_2px_rgba(0,0,0,0.3)]">
        {/* Liquid Glass Specular Top Highlight Crest */}
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent pointer-events-none" />

        {/* Liquid Curved Sheen Gradient */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/20 via-white/[0.03] to-transparent pointer-events-none" />

        {/* Navigation Page Links */}
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="relative z-10 px-2.5 sm:px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-zinc-200 hover:text-white rounded-full transition-all duration-200 hover:bg-white/15 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_2px_8px_rgba(0,0,0,0.25)] active:scale-95 whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
