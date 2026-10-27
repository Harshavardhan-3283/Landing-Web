import React, { useState } from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  Code2, 
  KeyRound, 
  Globe, 
  Send, 
  PhoneCall, 
  Copy, 
  Check, 
  Lock, 
  Zap, 
  Database, 
  Layers, 
  LayoutDashboard
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface WebsiteFormIntegrationPageProps {
  onOpenDemo?: () => void;
}

export const WebsiteFormIntegrationPage: React.FC<WebsiteFormIntegrationPageProps> = ({ onOpenDemo }) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const steps = [
    {
      step: '01',
      title: 'Generate an API Key',
      description: 'Generate a project-specific form API key.',
      icon: KeyRound,
    },
    {
      step: '02',
      title: 'Connect Your Website',
      description: 'Connect your website enquiry form to the integration.',
      icon: Globe,
    },
    {
      step: '03',
      title: 'Submit Lead Details',
      description: 'Send submitted lead details securely to your backend.',
      icon: Send,
    },
    {
      step: '04',
      title: 'Trigger the AI Call',
      description: 'Trigger the configured AI calling workflow.',
      icon: PhoneCall,
    },
    {
      step: '05',
      title: 'Track the Outcome',
      description: 'Track the call and its outcome in your client portal.',
      icon: LayoutDashboard,
    },
  ];

  const benefits = [
    {
      title: 'Faster lead follow-ups',
      description: 'Contact prospective buyers while their interest is hottest, reducing contact drop-off from hours to seconds.',
      icon: Zap,
    },
    {
      title: 'Reduced manual data entry',
      description: 'Eliminate error-prone retyping of customer phone numbers, names, and requirements across disjointed systems.',
      icon: Database,
    },
    {
      title: 'Project-specific lead routing',
      description: 'Direct inquiries from different landing pages or regional domains to specialized AI agents and isolated projects.',
      icon: Layers,
    },
    {
      title: 'Centralized tracking of enquiries and call outcomes',
      description: 'Unify incoming form payloads with call duration, transcript records, and appointment outcomes in one ledger.',
      icon: LayoutDashboard,
    },
  ];

  const sampleSnippet = `// POST /api/leads/submit
fetch("https://api.devdoes.ai/v1/leads/trigger", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer dev_live_••••••••••••••••"
  },
  body: JSON.stringify({
    projectId: "proj_bangalore_realty",
    fullName: "Priya Nair",
    phoneNumber: "+919876543210",
    serviceInterest: "3BHK Luxury Villa",
    triggerAiCall: true
  })
});`;

  return (
    <PlatformLayout
      category="INTEGRATIONS & MANAGEMENT"
      title="Website Form Integration"
      headline="Connect Your Website. Automate Your Follow-Ups."
      description="Connect your website enquiry forms with DevDoes so new leads can flow into your calling workflow automatically. When a customer submits a form, the configured integration can trigger an AI call without requiring your team to enter the same information manually."
      ctaText="Connect Your Website"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'Analytics & Reports', href: '/platform/analytics-reports' }}
      nextPage={{ title: 'WhatsApp Follow-Ups', href: '/platform/whatsapp-follow-ups' }}
    >
      {/* Split Hero: Website Enquiry Form on Left, DevDoes Calling Dashboard on Right */}
      <div className="mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 6 cols: Website Enquiry Form Mockup */}
          <div className="lg:col-span-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-6">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                  <span className="text-xs font-mono text-zinc-500">YOUR EXISTING WEBSITE FORM</span>
                </div>
                <span className="text-xs font-mono text-zinc-400">Client-Side Frontend</span>
              </div>

              <h3 className="text-lg font-bold text-zinc-950 mb-1">Schedule a VIP Site Tour</h3>
              <p className="text-xs text-zinc-500 mb-5">Fill in your contact information below for instant confirmation.</p>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <label className="block text-zinc-600 text-[11px] mb-1">Full Name</label>
                  <input
                    type="text"
                    value="Priya Nair"
                    readOnly
                    className="w-full p-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-zinc-600 text-[11px] mb-1">Phone Number</label>
                  <input
                    type="text"
                    value="+91 98765 43210"
                    readOnly
                    className="w-full p-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-zinc-600 text-[11px] mb-1">Preferred Unit Configuration</label>
                  <input
                    type="text"
                    value="3BHK East-Facing Villa"
                    readOnly
                    className="w-full p-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900"
                  />
                </div>
                <div className="pt-2">
                  <div className="w-full py-3 rounded-xl bg-zinc-950 text-white text-center font-sans font-semibold text-xs flex items-center justify-center gap-2">
                    <span>Submit Enquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
              <span>Form Trigger Status: Connected</span>
              <span className="text-emerald-700 font-bold">200 OK Handshake</span>
            </div>
          </div>

          {/* Right 6 cols: DevDoes Calling Dashboard Receiving Webhook */}
          <div className="lg:col-span-6 rounded-3xl border border-zinc-900 bg-zinc-950 text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono text-zinc-400">DEVDES AI CALLING CORE</span>
                </div>
                <span className="text-xs font-mono text-emerald-400">Webhook Dispatched</span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">Instant Automated Voice Outreach</h3>
              <p className="text-xs text-zinc-400 mb-5">Lead ingested in real-time. Outbound call scheduled automatically.</p>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="flex justify-between text-zinc-400 text-[11px]">
                    <span>Payload Ingestion:</span>
                    <span className="text-emerald-400">0.08s</span>
                  </div>
                  <div className="text-white">Caller: Priya Nair (+91 98765 43210)</div>
                  <div className="text-zinc-400 text-[11px]">Mapped Agent: Real Estate Qualification AI (v2.1)</div>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="flex justify-between text-zinc-400 text-[11px]">
                    <span>Dial Status:</span>
                    <span className="text-emerald-400 font-bold">Call In Progress (00:48)</span>
                  </div>
                  <div className="text-zinc-300 text-[11px] font-sans">
                    Agent confirming requirement for 3BHK East-Facing Villa and locking site visit for Saturday 10:30 AM.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
              <span>Zero manual entry</span>
              <span className="text-white font-semibold">Speed-to-lead: 6 Seconds</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Step Integration Workflow */}
      <div className="mb-20">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">How It Works</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            The Five-Step Integration Workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div key={idx} className="p-5 rounded-2xl border border-zinc-200 bg-white shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-zinc-900" />
                  </div>
                  <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Step {st.step}</div>
                  <h3 className="text-sm font-bold text-zinc-950 mb-1">{st.title}</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">{st.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Technical Integration & API Config Interface (Credentials Masked) */}
      <div className="mb-20 rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-10 text-white">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono mb-3">
            <Code2 className="w-3.5 h-3.5 text-zinc-200" />
            <span>Developer Reference</span>
          </div>
          <h2 className="text-2xl font-black text-white mb-2">
            Form-to-Backend-to-AI-Call Technical Flow
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Send lead records over standard HTTPS with your project-specific API secret. Credentials and tokens remain strictly masked.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 6 cols: API Key Management Interface (Masked) */}
          <div className="lg:col-span-5 rounded-2xl bg-zinc-900 border border-zinc-800 p-5 space-y-4">
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-wide">
              Project API Credentials
            </div>

            <div>
              <label className="block text-zinc-400 text-xs font-mono mb-1">Project Identifier</label>
              <input
                type="text"
                readOnly
                value="proj_bangalore_realty_891"
                className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-200"
              />
            </div>

            <div>
              <label className="block text-zinc-400 text-xs font-mono mb-1">Secret Form API Key</label>
              <div className="flex items-center gap-2">
                <input
                  type="password"
                  readOnly
                  value="dev_live_9981248719283741829"
                  className="flex-1 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-400 tracking-wider"
                />
                <button
                  onClick={handleCopyCode}
                  className="p-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <span className="text-[11px] font-mono text-zinc-500 mt-1 block">
                Never share secret credentials publicly in client-side code.
              </span>
            </div>

            <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 flex items-center gap-2 text-xs font-mono text-zinc-400">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>TLS 1.3 Transport Security & HMAC Signature Auth</span>
            </div>
          </div>

          {/* Right 7 cols: Code Implementation Example */}
          <div className="lg:col-span-7 rounded-2xl bg-zinc-900 border border-zinc-800 p-5 overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3 text-xs font-mono">
              <span className="text-zinc-400">PAYLOAD DISPATCH EXAMPLE</span>
              <span className="text-emerald-400 font-semibold">JSON / REST</span>
            </div>
            <pre className="text-xs font-mono text-zinc-300 overflow-x-auto p-2 leading-relaxed">
              <code>{sampleSnippet}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* 4 Key Benefits Grid */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Impact & Efficiency</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Key Benefits of Website Form Integration
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 transition-all">
                <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-zinc-900" />
                </div>
                <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{b.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{b.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </PlatformLayout>
  );
};
