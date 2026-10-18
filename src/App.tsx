import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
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
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <Navbar onOpenDemo={scrollToDemo} />

      {/* Main Sections (Alternating Pure Black & White) */}
      <main className="flex-1">
        {/* Page 1: Hero (Black) */}
        <Hero />

        {/* Page 2: The Problem & The Solution in One Page (White) */}
        <ProblemSolution onOpenDemo={scrollToDemo} />

        {/* Page 3: How It Works (Black) */}
        <HowItWorks onOpenDemo={scrollToDemo} />

        {/* Page 4: Key Features (White) */}
        <Features />

        {/* Page 5: Dashboard Preview (Black) */}
        <DashboardPreview />

        {/* Page 6: Industries (White) */}
        <Industries onOpenDemo={scrollToDemo} />

        {/* Page 7: Benefits (Black) */}
        <Benefits />

        {/* Page 8: FAQs (White) */}
        <FAQ onOpenDemo={scrollToDemo} />

        {/* Page 9: Main Enquiry and Demo Request Form (Black) */}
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
