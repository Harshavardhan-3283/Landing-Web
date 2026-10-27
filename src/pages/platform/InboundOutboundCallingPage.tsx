import React from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  PhoneIncoming, 
  PhoneOutgoing, 
  CheckCircle2, 
  Layers, 
  Zap, 
  BarChart2, 
  ShieldCheck,
  Server
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface InboundOutboundCallingPageProps {
  onOpenDemo?: () => void;
}

export const InboundOutboundCallingPage: React.FC<InboundOutboundCallingPageProps> = ({ onOpenDemo }) => {
  const benefits = [
    {
      title: 'Handle repetitive calls more efficiently',
      description: 'Free human staff from routine inquiries, FAQs, and repetitive appointment booking calls.',
      icon: Zap,
    },
    {
      title: 'Maintain consistent customer communication',
      description: 'Ensure every caller experiences polite, brand-aligned messaging without agent fatigue.',
      icon: ShieldCheck,
    },
    {
      title: 'Support higher call volumes within configured capacity',
      description: 'Simultaneously handle peaks in demand and bulk campaigns with scalable call concurrency.',
      icon: Layers,
    },
    {
      title: 'Track outcomes from a centralized dashboard',
      description: 'Every interaction, whether inbound or outbound, generates unified analytics and audit logs.',
      icon: BarChart2,
    },
  ];

  return (
    <PlatformLayout
      category="HOW IT WORKS"
      title="Inbound & Outbound Calling"
      headline="AI Calling That Works in Both Directions"
      description="Automate incoming and outgoing customer conversations with AI voice agents configured for your business workflows."
      ctaText="Explore AI Calling"
      onCtaClick={() => navigate('/platform/lead-to-appointment')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'How AI Calling Works', href: '/platform/how-it-works' }}
      nextPage={{ title: 'Lead-to-Appointment Workflow', href: '/platform/lead-to-appointment' }}
    >
      {/* Visually Balanced Split Layout: Inbound vs Outbound */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* Inbound AI Calling Card */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:border-zinc-300 transition-all">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 text-zinc-900 text-xs font-mono font-bold border border-zinc-200">
                <PhoneIncoming className="w-4 h-4 text-zinc-900" />
                <span>INBOUND DIRECTION</span>
              </div>
              <span className="text-xs font-mono text-zinc-500">24/7 Availability</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mb-4">
              Inbound AI Calling
            </h2>

            <p className="text-base text-zinc-600 leading-relaxed mb-6">
              Answer incoming customer calls, respond to common enquiries, capture relevant information, and assist with appointment requests.
            </p>

            {/* Inbound Visual Illustration */}
            <div className="rounded-2xl bg-zinc-50 border border-zinc-200 p-5 mb-6 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-200">
                <span className="text-zinc-500">Incoming Call Flow:</span>
                <span className="text-emerald-700 font-semibold">Zero Hold Time (Instant Pick-up)</span>
              </div>
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-white border border-zinc-200 text-zinc-800">
                  <span className="text-zinc-400 block text-[10px] mb-1">CALLER INITIATES</span>
                  "Hi, what are your consultation clinic timings for this Saturday?"
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 text-white border border-zinc-900">
                  <span className="text-zinc-400 block text-[10px] mb-1">AI AGENT REPLIES</span>
                  "Saturday clinic hours are 9:00 AM to 1:00 PM. Would you like me to book a general checkup slot for you?"
                </div>
              </div>
            </div>

            {/* Inbound Feature Points */}
            <ul className="space-y-3 text-sm text-zinc-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-950 shrink-0 mt-0.5" />
                <span>Zero dropped calls during peak business hours or after-hours.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-950 shrink-0 mt-0.5" />
                <span>Intelligent intent classification and real-time knowledge lookup.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-zinc-950 shrink-0 mt-0.5" />
                <span>Instant caller detail capture and appointment reservation.</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-200 flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>Concurrency: 5-50+ simultaneous incoming calls</span>
            <span className="text-zinc-900 font-semibold">Inbound SIP Ready</span>
          </div>
        </div>

        {/* Outbound AI Calling Card */}
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 text-white p-6 sm:p-8 flex flex-col justify-between shadow-xl">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 text-zinc-200 text-xs font-mono font-bold border border-zinc-800">
                <PhoneOutgoing className="w-4 h-4 text-white" />
                <span>OUTBOUND DIRECTION</span>
              </div>
              <span className="text-xs font-mono text-emerald-400">High-Speed Dispatch</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Outbound AI Calling
            </h2>

            <p className="text-base text-zinc-400 leading-relaxed mb-6">
              Contact new leads, follow up on enquiries, qualify prospects, provide configured information, and schedule callbacks or appointments.
            </p>

            {/* Outbound Visual Illustration */}
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 mb-6 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                <span className="text-zinc-400">Trigger: Form Submitted</span>
                <span className="text-zinc-300 font-semibold">Speed: Dialed in 8 Seconds</span>
              </div>
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-white">
                  <span className="text-zinc-400 block text-[10px] mb-1">AI AGENT CALLS PROSPECT</span>
                  "Hello Ananya! Calling from DevDoes following your pricing request. Are you looking to automate inbound or outbound calls?"
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-zinc-300">
                  <span className="text-zinc-400 block text-[10px] mb-1">LEAD RESPONDS</span>
                  "Both, we receive about 150 inquiries a day and want to automate qualification."
                </div>
              </div>
            </div>

            {/* Outbound Feature Points */}
            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Instant automated outreach right when customer interest is highest.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Configurable retry logic for unanswered and busy lines.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Dynamic call scripts tailored to the customer's specific campaign.</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>High-volume campaign bulk dialer</span>
            <span className="text-emerald-400 font-semibold">100% Traceable</span>
          </div>
        </div>
      </div>

      {/* Central Visual: Connecting Both Workflows to DevDoes Platform */}
      <div className="mb-20 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">Unified Architecture</span>
          <h2 className="text-2xl font-black text-zinc-950 mt-1">
            Two Directions, One Unified Voice Core
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Inbound and outbound pipelines share the same business knowledge base, calendar availability, and reporting hub.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Left Node */}
          <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mx-auto mb-3">
              <PhoneIncoming className="w-6 h-6 text-zinc-900" />
            </div>
            <h4 className="font-bold text-zinc-950 mb-1">Inbound Traffic</h4>
            <p className="text-xs text-zinc-600">Customer hotline calls & support queries routed directly to voice agent.</p>
          </div>

          {/* Central Hub */}
          <div className="p-6 rounded-2xl bg-zinc-950 text-white border border-zinc-900 shadow-lg text-center relative">
            <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center mx-auto mb-3">
              <Server className="w-6 h-6 text-white" />
            </div>
            <div className="text-xs font-mono text-zinc-400 mb-1">DEVDES VOICE PLATFORM</div>
            <h4 className="font-bold text-white text-base mb-1">Centralized AI Core</h4>
            <p className="text-xs text-zinc-400">Knowledge rules, speech synthesis, appointment calendar & security compliance.</p>
          </div>

          {/* Right Node */}
          <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mx-auto mb-3">
              <PhoneOutgoing className="w-6 h-6 text-zinc-900" />
            </div>
            <h4 className="font-bold text-zinc-950 mb-1">Outbound Campaigns</h4>
            <p className="text-xs text-zinc-600">Lead triggers from website forms, CRM webhooks, and manual batch lists.</p>
          </div>
        </div>
      </div>

      {/* Business Benefits Grid (4 Items) */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Value Proposition</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Business Benefits of Dual-Direction AI Calling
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
