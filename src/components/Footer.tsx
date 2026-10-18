import React from 'react';
import { BrandLogo } from './BrandLogo';
import { Shield, FileText, Lock, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenTeamPortal: () => void;
  onOpenDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenTerms,
  onOpenTeamPortal,
  onOpenDemo,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'Industries', href: '#industries' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#demo-form' },
  ];

  const featureLinks = [
    { label: 'Autonomous AI Voice Calling', href: '#features' },
    { label: 'WhatsApp Lead Follow-Ups', href: '#features' },
    { label: 'Smart Appointment Scheduling', href: '#features' },
    { label: 'Call Recording & Transcripts', href: '#features' },
    { label: 'Lead Management & Reports', href: '#features' },
    { label: 'Multi-Client Workspaces', href: '#features' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#05070c] border-t border-white/10 pt-16 pb-12 text-slate-400 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand info (Col 1-5) */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo size="md" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm pt-2">
              DevDoes AI Calling CRM is an enterprise-grade autonomous lead follow-up platform that automates customer communication through AI voice calls, WhatsApp messages, and direct calendar scheduling.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600/80 hover:bg-blue-600 border border-blue-400/30 transition-all shadow-md shadow-blue-600/20"
              >
                <span>Book a Free Demonstration</span>
              </button>
            </div>
          </div>

          {/* Navigation Links (Col 6-7) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Features (Col 8-10) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Core Capabilities
            </h4>
            <ul className="space-y-2 text-xs">
              {featureLinks.map((feat) => (
                <li key={feat.label}>
                  <a
                    href={feat.href}
                    onClick={(e) => handleLinkClick(e, feat.href)}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {feat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & Team (Col 11-12) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Enquiry &amp; Support
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="leading-relaxed">
                Connect directly through our enquiry form to schedule a tailored walkthrough.
              </p>
              <div className="pt-2">
                <a
                  href="#demo-form"
                  onClick={(e) => handleLinkClick(e, '#demo-form')}
                  className="text-blue-400 hover:underline font-semibold block"
                >
                  Submit Demo Request &rarr;
                </a>
              </div>

              {/* Discreet Business Team Portal Link */}
              <div className="pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={onOpenTeamPortal}
                  className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-300 transition-colors"
                  title="DevDoes Team Submissions Viewer"
                >
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Team Submissions Portal</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <span>&copy; {new Date().getFullYear()} DevDoes AI Calling CRM. All rights reserved.</span>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-slate-300 flex items-center gap-1 transition-colors"
            >
              <Shield className="w-3 h-3" />
              <span>Privacy Policy</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-slate-300 flex items-center gap-1 transition-colors"
            >
              <FileText className="w-3 h-3" />
              <span>Terms &amp; Conditions</span>
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-[#0e1322] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
            aria-label="Scroll to top"
          >
            <span className="text-[11px]">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
