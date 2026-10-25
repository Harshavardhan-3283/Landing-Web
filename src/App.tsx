import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
import { Industries } from './components/Industries';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { DemoForm } from './components/DemoForm';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModals';
import { TeamSubmissionsModal } from './components/TeamSubmissionsModal';

export const App: React.FC = () => {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [teamPortalOpen, setTeamPortalOpen] = useState<boolean>(false);

  // Smooth scroll helper to Demo Enquiry Form
  const scrollToDemo = () => {
    const el = document.querySelector('#demo-form') || document.querySelector('#hero-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      const input = document.getElementById('fullName') || document.getElementById('heroFullName');
      if (input) {
        setTimeout(() => input.focus(), 400);
      }
    }
  };

  // Keyboard shortcut (Ctrl + Shift + E) for team portal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        e.preventDefault();
        setTeamPortalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black flex flex-col font-sans selection:bg-[#9c9dd9] selection:text-black">
      {/* Navigation */}
      <Navbar onOpenDemo={scrollToDemo} />

      {/* Main Sections (Alternating Pure White & Black) */}
      <main className="flex-1">
        {/* Page 1: Hero with Services & Pricing Card (White) */}
        <Hero
          onOpenPrivacy={() => setLegalModalType('privacy')}
          onOpenQuote={scrollToDemo}
        />

        {/* Page 2: The Problem & The Solution (Black) */}
        <ProblemSolution onOpenDemo={scrollToDemo} />

        {/* Page 3: Industries (White) */}
        <Industries onOpenDemo={scrollToDemo} />

        {/* Page 4: Pricing (White) */}
        <Pricing onOpenDemo={scrollToDemo} />

        {/* Page 5: FAQs (Black) */}
        <FAQ onOpenDemo={scrollToDemo} />

        {/* Page 6: Dedicated Demo Enquiry Form (White) */}
        <DemoForm onOpenPrivacy={() => setLegalModalType('privacy')} />
      </main>

      {/* Page 10: Footer (Black) */}
      <Footer
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
        onOpenTeamPortal={() => setTeamPortalOpen(true)}
        onOpenDemo={scrollToDemo}
      />

      {/* Legal Modals */}
      <LegalModal
        isOpen={Boolean(legalModalType)}
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Team Submissions Review Portal */}
      <TeamSubmissionsModal
        isOpen={teamPortalOpen}
        onClose={() => setTeamPortalOpen(false)}
      />
    </div>
  );
};

export default App;
