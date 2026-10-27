import React from 'react';
import { BrandLogo } from './BrandLogo';
import { Shield, FileText, Lock, ArrowUp, ExternalLink } from 'lucide-react';
import { getLoginUrl, getSignupUrl, getAppUrl } from '../utils/aiToolUrls';
import { navigate } from '../utils/router';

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
    { label: 'Platform Overview', href: '/platform/overview' },
    { label: 'Pricing Plans', href: '#pricing' },
    { label: 'Industries', href: '#industries' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#demo-form' },
  ];

  const portalLinks = [
    { label: 'Client Sign In', href: getLoginUrl() },
    { label: 'Create Account / Sign Up', href: getSignupUrl() },
    { label: 'Launch AI Portal', href: getAppUrl() },
  ];

  const featureLinks = [
    { label: 'How AI Calling Works', href: '/platform/how-it-works' },
    { label: 'Inbound & Outbound Calling', href: '/platform/inbound-outbound' },
    { label: 'Lead-to-Appointment Workflow', href: '/platform/lead-to-appointment' },
    { label: 'AI Agent Training', href: '/platform/ai-agent-training' },
    { label: 'Call History & Recordings', href: '/platform/call-history-recordings' },
    { label: 'Analytics & Reports', href: '/platform/analytics-reports' },
    { label: 'Website Form Integration', href: '/platform/website-form-integration' },
    { label: 'WhatsApp Follow-Ups', href: '/platform/whatsapp-follow-ups' },
    { label: 'Projects & Team Management', href: '/platform/projects-team-management' },
    { label: 'Usage & Billing', href: '/platform/usage-billing' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href.startsWith('/platform/')) {
      navigate(href);
    } else if (href.startsWith('#')) {
      if (window.location.pathname !== '/') {
        navigate('/', href);
      } else {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <footer className="bg-black border-t border-white/10 pt-10 sm:pt-12 pb-8 text-zinc-400 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 pb-8 border-b border-white/10">
          {/* Brand info */}
          <div className="lg:col-span-4 space-y-3">
            <BrandLogo size="sm" variant="light" />
            <p className="text-xs text-zinc-300 leading-relaxed max-w-sm pt-1">
              DevDoes AI Calling CRM is an enterprise-grade autonomous lead follow-up platform that automates customer communication through AI voice calls, WhatsApp messages, and direct calendar scheduling.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-all border border-white cursor-pointer"
              >
                <span>Book Demo</span>
              </button>
              <a
                href={getSignupUrl()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all cursor-pointer"
              >
                <span>Get Started Free</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Tool & Access */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">
              AI Tool
            </h4>
            <ul className="space-y-1.5 text-xs">
              {portalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-300 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3 h-3 text-zinc-500 group-hover:text-white transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">
              Capabilities
            </h4>
            <ul className="space-y-1.5 text-xs">
              {featureLinks.map((feat) => (
                <li key={feat.label}>
                  <a
                    href={feat.href}
                    onClick={(e) => handleLinkClick(e, feat.href)}
                    className="hover:text-white transition-colors"
                  >
                    {feat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Team Portal */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">
              Enquiry &amp; Support
            </h4>
            <div className="space-y-1.5 text-xs text-zinc-400">
              <p className="leading-relaxed">
                Connect directly through our enquiry form to schedule a tailored walkthrough.
              </p>
              <div className="pt-1.5">
                <a
                  href="#demo-form"
                  onClick={(e) => handleLinkClick(e, '#demo-form')}
                  className="text-white hover:underline font-bold block"
                >
                  Submit Demo Request &rarr;
                </a>
              </div>

              {/* Discreet Business Team Portal Link */}
              <div className="pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={onOpenTeamPortal}
                  className="flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-white transition-colors cursor-pointer"
                  title="DevDoes Team Submissions Viewer"
                >
                  <Lock className="w-3 h-3 text-zinc-500" />
                  <span>Team Submissions Portal</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4 text-zinc-500">
            <span>&copy; {new Date().getFullYear()} DevDoes AI Calling CRM. All rights reserved.</span>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <Shield className="w-3 h-3" />
              <span>Privacy Policy</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <FileText className="w-3 h-3" />
              <span>Terms &amp; Conditions</span>
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-zinc-900 border border-white/15 hover:border-white text-zinc-300 hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
