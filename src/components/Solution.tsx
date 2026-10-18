import React, { useState } from 'react';
import {
  PhoneCall,
  Bot,
  Calendar,
  MessageSquare,
  FileSpreadsheet,
  CheckCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SOLUTION_CAPABILITIES } from '../data/siteContent';

const capabilityIcons = [
  PhoneCall,
  Bot,
  Zap,
  Calendar,
  MessageSquare,
  FileSpreadsheet,
];

export const Solution: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  const [activeCapability, setActiveCapability] = useState(0);

  const capabilityDetails = [
    {
      previewTitle: 'Sub-Minute Voice Call Initiation',
      detailSnippet:
        'As soon as a prospect clicks submit on your landing page form, DevDoes triggers an outbound call via SIP telephony, connecting with your lead while their purchase intent is hottest.',
      technicalTag: 'Fast Webhook Dispatch',
      outcomeSnippet: 'Call connected in ~18 seconds',
    },
    {
      previewTitle: 'Configured Knowledge Retrieval',
      detailSnippet:
        'The conversational AI agent is conditioned on your specific product pricing, office hours, doctor schedules, or site-visit procedures, providing clear and accurate answers.',
      technicalTag: 'RAG Knowledge Model',
      outcomeSnippet: '98% FAQ resolution accuracy',
    },
    {
      previewTitle: 'Automated Intent & Outcome Tagging',
      detailSnippet:
        'Every response is categorized in real time: "High Intent", "Budget Fit", "Needs Follow-up", or "Not Interested", eliminating subjective manual sales notes.',
      technicalTag: 'NLP Intent Extraction',
      outcomeSnippet: 'Structured data saved to CRM',
    },
    {
      previewTitle: 'Direct Calendar & Callback Booking',
      detailSnippet:
        'The AI checks real-time slot availability, negotiates convenient times with the customer, locks the calendar appointment, and registers callbacks for busy leads.',
      technicalTag: 'Calendar Integration',
      outcomeSnippet: 'Instant Google / Outlook lock',
    },
    {
      previewTitle: 'Client-Owned WhatsApp Automation',
      detailSnippet:
        'Dispatches appointment booking links, brochures, or reschedule buttons through your business’s verified WhatsApp number so the customer recognizes your brand.',
      technicalTag: 'Official WhatsApp Business API',
      outcomeSnippet: 'Interactive template delivered',
    },
    {
      previewTitle: 'Centralized Call Auditing & Telemetry',
      detailSnippet:
        'View complete audio playbacks, spoken transcripts, call durations, and status reports within a secure client workspace, providing 100% transparency.',
      technicalTag: 'Unified Dashboard Telemetry',
      outcomeSnippet: 'Full audio & transcript history',
    },
  ];

  return (
    <section id="solution" className="py-24 bg-[#07090e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-semibold text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Autonomous Follow-Up Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Meet Your{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              AI-Powered Calling Assistant.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            DevDoes AI Calling CRM automates the lead follow-up journey from the precise second an enquiry arrives, combining voice, WhatsApp, and calendar scheduling into one seamless system.
          </p>
        </div>

        {/* Interactive Capability Showcase */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Capability List */}
          <div className="lg:col-span-7 space-y-3">
            {SOLUTION_CAPABILITIES.map((cap, index) => {
              const Icon = capabilityIcons[index] || PhoneCall;
              const isSelected = activeCapability === index;

              return (
                <div
                  key={cap.id}
                  onClick={() => setActiveCapability(index)}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                    isSelected
                      ? 'bg-[#101627] border-blue-500/50 shadow-lg shadow-blue-500/10'
                      : 'bg-[#0b0f19] border-white/5 hover:border-white/15 hover:bg-[#0e1322]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2.5 rounded-xl border shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-blue-600/20 border-blue-500/40 text-blue-300'
                          : 'bg-white/5 border-white/10 text-slate-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1 w-full">
                      <div className="flex items-center justify-between">
                        <h3 className={`text-base font-bold transition-colors ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                          {cap.title}
                        </h3>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300">
                          {cap.tag}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Capability Live Inspector */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl bg-[#0c111e] border border-blue-500/30 p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />

              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                  Capability Deep Dive #{activeCapability + 1}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium">
                  Verified Feature
                </span>
              </div>

              <div className="py-6 space-y-5 text-left">
                <h4 className="text-xl font-bold text-white">
                  {capabilityDetails[activeCapability].previewTitle}
                </h4>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {capabilityDetails[activeCapability].detailSnippet}
                </p>

                <div className="p-4 rounded-xl bg-[#080c16] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Engine Mode:</span>
                    <span className="text-blue-400 font-semibold">
                      {capabilityDetails[activeCapability].technicalTag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Observed Metric:</span>
                    <span className="text-emerald-400 font-semibold">
                      {capabilityDetails[activeCapability].outcomeSnippet}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/25 transition-colors border border-blue-400/30"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Experience This in a Live Demo</span>
                  </button>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 text-center border-t border-white/5 pt-3">
                Transparent AI: Tested across production client calling workflows.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
