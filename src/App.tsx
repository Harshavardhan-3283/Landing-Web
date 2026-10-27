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
import { usePathRouter, navigate, scrollToHashTarget } from './utils/router';

// 12 Platform Pages
import {
  PlatformOverviewPage,
  HowAiCallingWorksPage,
  InboundOutboundCallingPage,
  LeadToAppointmentPage,
  AiAgentTrainingPage,
  AppointmentSchedulingPage,
  CallHistoryRecordingsPage,
  AnalyticsReportsPage,
  WebsiteFormIntegrationPage,
  WhatsAppFollowUpsPage,
  ProjectsTeamManagementPage,
  UsageBillingPage,
} from './pages/platform';

export const App: React.FC = () => {
  const { currentPath, currentHash } = usePathRouter();
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [teamPortalOpen, setTeamPortalOpen] = useState<boolean>(false);

  // Automatically scroll to target hash section on route or hash changes
  useEffect(() => {
    if (currentHash) {
      if (!scrollToHashTarget(currentHash)) {
        const t1 = setTimeout(() => scrollToHashTarget(currentHash), 60);
        const t2 = setTimeout(() => scrollToHashTarget(currentHash), 200);
        const t3 = setTimeout(() => scrollToHashTarget(currentHash), 450);
        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(t3);
        };
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPath, currentHash]);

  // Smooth scroll or navigation helper to Demo Enquiry Form
  const scrollToDemo = () => {
    if (currentPath !== '/') {
      navigate('/', '#demo-form');
    } else {
      const el = document.querySelector('#demo-form') || document.querySelector('#hero-card');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        const input = document.getElementById('fullName') || document.getElementById('heroFullName');
        if (input) {
          setTimeout(() => input.focus(), 400);
        }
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

  // Render the appropriate page content based on current path
  const renderContent = () => {
    switch (currentPath) {
      case '/platform/overview':
        return <PlatformOverviewPage onOpenDemo={scrollToDemo} />;
      case '/platform/how-it-works':
        return <HowAiCallingWorksPage onOpenDemo={scrollToDemo} />;
      case '/platform/inbound-outbound':
        return <InboundOutboundCallingPage onOpenDemo={scrollToDemo} />;
      case '/platform/lead-to-appointment':
        return <LeadToAppointmentPage onOpenDemo={scrollToDemo} />;
      case '/platform/ai-agent-training':
        return <AiAgentTrainingPage onOpenDemo={scrollToDemo} />;
      case '/platform/appointment-scheduling':
        return <AppointmentSchedulingPage onOpenDemo={scrollToDemo} />;
      case '/platform/call-history-recordings':
        return <CallHistoryRecordingsPage onOpenDemo={scrollToDemo} />;
      case '/platform/analytics-reports':
        return <AnalyticsReportsPage onOpenDemo={scrollToDemo} />;
      case '/platform/website-form-integration':
        return <WebsiteFormIntegrationPage onOpenDemo={scrollToDemo} />;
      case '/platform/whatsapp-follow-ups':
        return <WhatsAppFollowUpsPage onOpenDemo={scrollToDemo} />;
      case '/platform/projects-team-management':
        return <ProjectsTeamManagementPage onOpenDemo={scrollToDemo} />;
      case '/platform/usage-billing':
        return <UsageBillingPage onOpenDemo={scrollToDemo} />;
      default:
        return (
          <main className="flex-1">
            {/* Page 1: Hero with Services & Pricing Card (White) */}
            <Hero
              onOpenPrivacy={() => setLegalModalType('privacy')}
              onOpenQuote={scrollToDemo}
            />

            {/* Page 2: Platform (Black) */}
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
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col font-sans selection:bg-[#9c9dd9] selection:text-black">
      {/* Navigation */}
      <Navbar onOpenDemo={scrollToDemo} />

      {/* Main Page View */}
      {renderContent()}

      {/* Footer */}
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
