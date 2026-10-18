import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { DashboardPreview } from './components/DashboardPreview';
import { Industries } from './components/Industries';
import { Benefits } from './components/Benefits';
import { FAQ } from './components/FAQ';
import { DemoForm } from './components/DemoForm';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModals';
import { TeamSubmissionsModal } from './components/TeamSubmissionsModal';

export const App: React.FC = () => {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [teamPortalOpen, setTeamPortalOpen] = useState<boolean>(false);

  // Smooth scroll helper
  const scrollToDemo = () => {
    const el = document.querySelector('#demo-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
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
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-white">
      {/* Navigation */}
      <Navbar onOpenDemo={scrollToDemo} />

      {/* Main Sections */}
      <main className="flex-1">
        {/* Section 2: Hero */}
        <Hero onOpenDemo={scrollToDemo} />

        {/* Section 3: The Problem */}
        <Problem />

        {/* Section 4: The Solution */}
        <Solution onOpenDemo={scrollToDemo} />

        {/* Section 5: How It Works */}
        <HowItWorks onOpenDemo={scrollToDemo} />

        {/* Section 6: Key Features */}
        <Features />

        {/* Section 7: Dashboard Preview */}
        <DashboardPreview />

        {/* Section 8: Industries */}
        <Industries onOpenDemo={scrollToDemo} />

        {/* Section 9: Benefits */}
        <Benefits />

        {/* Section 10: FAQs */}
        <FAQ onOpenDemo={scrollToDemo} />

        {/* Section 11: Main Enquiry and Demo Request Form */}
        <DemoForm onOpenPrivacy={() => setLegalModalType('privacy')} />
      </main>

      {/* Section 12: Footer */}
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
