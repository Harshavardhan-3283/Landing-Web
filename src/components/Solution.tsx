import React, { useState } from 'react';
import {
  PhoneCall,
  Bot,
  Calendar,
  MessageSquare,
  FileSpreadsheet,
  CheckCircle,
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
    <section id="solution" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/20 bg-zinc-900 text-xs font-bold text-white uppercase tracking-wider">
            <span>Autonomous Follow-Up Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Meet Your AI-Powered Calling Assistant.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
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
                  className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                    isSelected
                      ? 'bg-zinc-900 border-white text-white'
                      : 'bg-zinc-950 border-white/10 hover:border-white/30 text-zinc-300'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2.5 rounded-xl border shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white text-black border-white'
                          : 'bg-zinc-900 text-white border-white/15'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1 w-full">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white">
                          {cap.title}
                        </h3>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/20 bg-white/10 text-white">
                          {cap.tag}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Capability Inspector */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl bg-zinc-950 border border-white/25 p-7 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                  Capability #{activeCapability + 1}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded bg-white text-black font-bold">
                  Verified Feature
                </span>
              </div>

              <div className="py-6 space-y-5 text-left">
                <h4 className="text-xl font-bold text-white">
                  {capabilityDetails[activeCapability].previewTitle}
                </h4>

                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                  {capabilityDetails[activeCapability].detailSnippet}
                </p>

                <div className="p-4 rounded-xl bg-black border border-white/15 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Engine Mode:</span>
                    <span className="text-white font-bold">
                      {capabilityDetails[activeCapability].technicalTag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Observed Metric:</span>
                    <span className="text-white font-bold">
                      {capabilityDetails[activeCapability].outcomeSnippet}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-black bg-white hover:bg-zinc-200 transition-colors border border-white"
                  >
                    <CheckCircle className="w-4 h-4 text-black" />
                    <span>Experience This in a Live Demo</span>
                  </button>
                </div>
              </div>

              <div className="text-[11px] text-zinc-500 text-center border-t border-white/10 pt-3 font-mono">
                Tested across production client calling workflows.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
