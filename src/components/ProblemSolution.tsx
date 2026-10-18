import React, { useState } from 'react';
import {
  PhoneCall,
  CalendarCheck,
  MessageSquare,
  Bot,
  Volume2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileAudio,
  UserCheck,
} from 'lucide-react';

interface ProblemSolutionProps {
  onOpenDemo: () => void;
}

export const ProblemSolution: React.FC<ProblemSolutionProps> = ({ onOpenDemo }) => {
  const [activeNode, setActiveNode] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'flow' | 'comparison'>('flow');

  const nodes = [
    {
      id: 'incoming-call',
      title: '1. Instant AI Voice Call',
      badge: 'Autonomous Calling',
      icon: PhoneCall,
      position: 'top-left',
      problem: 'Website enquiries remain unanswered; sales reps take an average of 42+ hours to contact inbound leads.',
      solution: 'Triggers an autonomous AI voice call to the lead in under 60 seconds, answering questions from your business knowledge base.',
      metric: '< 60s Contact Time',
      metricLabel: 'Zero Dialing Delay',
      detailSnippet: 'SIP telephony auto-dials the prospect while their buying intent is at its peak.',
    },
    {
      id: 'lead-qualified',
      title: '2. Lead Intent Qualification',
      badge: 'Score: 94% High Intent',
      icon: UserCheck,
      position: 'bottom-left',
      problem: 'Reps waste up to 4 hours daily dialing unanswered calls, bad numbers, and non-serious tyre-kickers.',
      solution: 'AI conversationally screens intent, budget, timeline, and requirements, tagging outcomes with structured precision.',
      metric: '70% Manual Time Saved',
      metricLabel: 'Automated Lead Vetting',
      detailSnippet: 'Structured qualification metrics directly synchronized to your CRM records.',
    },
    {
      id: 'appointment-booked',
      title: '3. Appointment Scheduling',
      badge: 'Calendar Confirmed',
      icon: CalendarCheck,
      position: 'top-right',
      problem: 'Appointments are missed or poorly tracked, resulting in double bookings and high consultation no-show rates.',
      solution: 'AI negotiates convenient times, checks real-time calendar availability, and locks in appointment or callback slots.',
      metric: '0 Double Bookings',
      metricLabel: 'Direct Calendar Sync',
      detailSnippet: 'Syncs with Google Calendar, Outlook, and Cal.com with automated reminders.',
    },
    {
      id: 'whatsapp-audit',
      title: '4. WhatsApp Follow-Up & Audit',
      badge: 'Delivered via WABA',
      icon: MessageSquare,
      position: 'bottom-right',
      problem: 'Businesses lack visibility into what happened on the call, with zero recordings or standardized follow-ups.',
      solution: 'Sends instant WhatsApp brochures, site visit pin links, and stores 100% audio recordings and spoken transcripts.',
      metric: '100% Audit Trail',
      metricLabel: 'Transcripts & Recordings',
      detailSnippet: 'Sent from your verified WhatsApp Business number with complete telemetry.',
    },
  ];

  const pipelineSteps = [
    {
      title: 'Enquiry Received',
      subtitle: 'Website Inbound',
      icon: PhoneCall,
      step: '01',
    },
    {
      title: 'AI Conversation',
      subtitle: 'Autonomous Speech',
      icon: Bot,
      step: '02',
    },
    {
      title: 'Lead Qualification',
      subtitle: 'Intent & Budget',
      icon: TrendingUp,
      step: '03',
    },
    {
      title: 'Slot Confirmed',
      subtitle: 'Calendar Booked',
      icon: CalendarCheck,
      step: '04',
    },
    {
      title: 'WhatsApp Follow-Up',
      subtitle: 'Audit & Records',
      icon: FileAudio,
      step: '05',
    },
  ];

  return (
    <section
      id="problem-solution"
      className="py-28 bg-white text-black relative border-t border-black/10 select-none"
    >
      {/* Subtle light dot grid */}
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-black/20 bg-zinc-100 text-xs font-bold text-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>The Problem &amp; The AI Solution</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight leading-[1.12]">
            Every Missed Follow-Up Is a Missed Opportunity.{' '}
            <span className="block text-zinc-500 font-extrabold mt-1">
              Meet Your AI-Powered Calling Assistant.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-700 font-medium max-w-2xl mx-auto">
            See how DevDoes replaces slow, manual follow-up friction with autonomous voice calling, intelligent appointment booking, and instant WhatsApp workflows.
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-zinc-100 border border-zinc-300 text-xs font-bold mt-2">
            <button
              type="button"
              onClick={() => setViewMode('flow')}
              className={`px-4 py-1.5 rounded-lg transition-all ${
                viewMode === 'flow'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-zinc-600 hover:text-black'
              }`}
            >
              Interactive AI Hub Architecture
            </button>
            <button
              type="button"
              onClick={() => setViewMode('comparison')}
              className={`px-4 py-1.5 rounded-lg transition-all ${
                viewMode === 'comparison'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-zinc-600 hover:text-black'
              }`}
            >
              Problem vs. Solution Table
            </button>
          </div>
        </div>

        {/* View Mode 1: Central AI Hub Diagram (Matching User's Reference Architecture) */}
        {viewMode === 'flow' ? (
          <div className="mt-14 space-y-12">
            {/* Main Interactive Diagram Canvas */}
            <div className="relative rounded-3xl bg-zinc-50 border border-zinc-300 p-6 sm:p-12 shadow-xl overflow-hidden">
              {/* Connecting circuit lines SVG overlay (Desktop) */}
              <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
              >
                {/* Line: Top-Left Card -> Center Node */}
                <path
                  d="M 280 150 C 380 150, 420 300, 500 300"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="opacity-40 animate-pulse"
                />
                {/* Line: Bottom-Left Card -> Center Node */}
                <path
                  d="M 280 450 C 380 450, 420 300, 500 300"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="opacity-40 animate-pulse"
                />
                {/* Line: Center Node -> Top-Right Card */}
                <path
                  d="M 500 300 C 580 300, 620 150, 720 150"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="opacity-40 animate-pulse"
                />
                {/* Line: Center Node -> Bottom-Right Card */}
                <path
                  d="M 500 300 C 580 300, 620 450, 720 450"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="opacity-40 animate-pulse"
                />
              </svg>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                {/* Left Column: Top-Left & Bottom-Left Cards */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Card 1: Instant AI Voice Call */}
                  <div
                    onClick={() => setActiveNode(0)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                      activeNode === 0
                        ? 'bg-black text-white border-black shadow-xl scale-[1.02]'
                        : 'bg-white text-black border-zinc-300 hover:border-black'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                          activeNode === 0 ? 'bg-white text-black' : 'bg-black text-white'
                        }`}
                      >
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                          activeNode === 0
                            ? 'bg-zinc-800 text-white border border-zinc-700'
                            : 'bg-zinc-100 text-black border border-zinc-300'
                        }`}
                      >
                        {nodes[0].badge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold mb-1">{nodes[0].title}</h4>
                    <p
                      className={`text-xs leading-relaxed ${
                        activeNode === 0 ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {nodes[0].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200/40 flex items-center justify-between text-[11px] font-mono font-bold">
                      <span className={activeNode === 0 ? 'text-zinc-400' : 'text-zinc-500'}>Contact Time:</span>
                      <span className={activeNode === 0 ? 'text-white' : 'text-black'}>{nodes[0].metric}</span>
                    </div>
                  </div>

                  {/* Card 2: Lead Intent Qualification */}
                  <div
                    onClick={() => setActiveNode(1)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                      activeNode === 1
                        ? 'bg-black text-white border-black shadow-xl scale-[1.02]'
                        : 'bg-white text-black border-zinc-300 hover:border-black'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                          activeNode === 1 ? 'bg-white text-black' : 'bg-black text-white'
                        }`}
                      >
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                          activeNode === 1
                            ? 'bg-zinc-800 text-white border border-zinc-700'
                            : 'bg-zinc-100 text-black border border-zinc-300'
                        }`}
                      >
                        {nodes[1].badge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold mb-1">{nodes[1].title}</h4>
                    <p
                      className={`text-xs leading-relaxed ${
                        activeNode === 1 ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {nodes[1].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200/40 flex items-center justify-between text-[11px] font-mono font-bold">
                      <span className={activeNode === 1 ? 'text-zinc-400' : 'text-zinc-500'}>Efficiency Gain:</span>
                      <span className={activeNode === 1 ? 'text-white' : 'text-black'}>{nodes[1].metric}</span>
                    </div>
                  </div>
                </div>

                {/* Center Node: The AI Voice Agent Core Mascot (Matching Reference Image) */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center py-6 text-center">
                  <div className="relative group cursor-pointer">
                    {/* Concentric pulsing acoustic rings */}
                    <div className="absolute -inset-4 rounded-full border border-black/15 animate-ping opacity-30"></div>
                    <div className="absolute -inset-8 rounded-full border border-black/10"></div>
                    <div className="absolute -inset-12 rounded-full border border-black/5 hidden sm:block"></div>

                    {/* Central Sphere Mascot */}
                    <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-black text-white border-4 border-white shadow-2xl flex flex-col items-center justify-center p-4 transition-transform duration-300 group-hover:scale-105">
                      <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/30 flex items-center justify-center mb-2">
                        <Bot className="w-8 h-8 text-white" />
                      </div>
                      <span className="text-xs font-black tracking-wider uppercase font-mono">
                        DevDoes AI
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        Autonomous Voice
                      </span>
                    </div>

                    {/* Acoustic Soundwave Pill Underneath (Direct from Reference Image) */}
                    <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-zinc-400 shadow-md">
                      <Volume2 className="w-3.5 h-3.5 text-black animate-pulse" />
                      <div className="flex items-center gap-0.5">
                        {[10, 18, 14, 22, 12, 20, 16, 12, 18, 10].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}px` }}
                            className="w-0.5 bg-black rounded-full"
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-black ml-1">
                        Active Call Engine
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-500 font-mono mt-4">
                    Click any node to inspect Problem vs. Solution
                  </p>
                </div>

                {/* Right Column: Top-Right & Bottom-Right Cards */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Card 3: Appointment Scheduling */}
                  <div
                    onClick={() => setActiveNode(2)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                      activeNode === 2
                        ? 'bg-black text-white border-black shadow-xl scale-[1.02]'
                        : 'bg-white text-black border-zinc-300 hover:border-black'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                          activeNode === 2 ? 'bg-white text-black' : 'bg-black text-white'
                        }`}
                      >
                        <CalendarCheck className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                          activeNode === 2
                            ? 'bg-zinc-800 text-white border border-zinc-700'
                            : 'bg-zinc-100 text-black border border-zinc-300'
                        }`}
                      >
                        {nodes[2].badge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold mb-1">{nodes[2].title}</h4>
                    <p
                      className={`text-xs leading-relaxed ${
                        activeNode === 2 ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {nodes[2].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200/40 flex items-center justify-between text-[11px] font-mono font-bold">
                      <span className={activeNode === 2 ? 'text-zinc-400' : 'text-zinc-500'}>Calendar Sync:</span>
                      <span className={activeNode === 2 ? 'text-white' : 'text-black'}>{nodes[2].metric}</span>
                    </div>
                  </div>

                  {/* Card 4: WhatsApp Follow-Up & Audit */}
                  <div
                    onClick={() => setActiveNode(3)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                      activeNode === 3
                        ? 'bg-black text-white border-black shadow-xl scale-[1.02]'
                        : 'bg-white text-black border-zinc-300 hover:border-black'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                          activeNode === 3 ? 'bg-white text-black' : 'bg-black text-white'
                        }`}
                      >
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                          activeNode === 3
                            ? 'bg-zinc-800 text-white border border-zinc-700'
                            : 'bg-zinc-100 text-black border border-zinc-300'
                        }`}
                      >
                        {nodes[3].badge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold mb-1">{nodes[3].title}</h4>
                    <p
                      className={`text-xs leading-relaxed ${
                        activeNode === 3 ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {nodes[3].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200/40 flex items-center justify-between text-[11px] font-mono font-bold">
                      <span className={activeNode === 3 ? 'text-zinc-400' : 'text-zinc-500'}>Audit Coverage:</span>
                      <span className={activeNode === 3 ? 'text-white' : 'text-black'}>{nodes[3].metric}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Inspector Deep-Dive Bar */}
              <div className="mt-8 p-5 rounded-2xl bg-zinc-100 border border-zinc-300 text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-sans">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-black shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider text-black">
                      The Problem:
                    </span>
                    <span className="text-xs text-zinc-700 font-medium">
                      {nodes[activeNode].problem}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider text-black">
                      DevDoes Solution:
                    </span>
                    <span className="text-xs text-black font-semibold">
                      {nodes[activeNode].detailSnippet}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-black hover:bg-zinc-800 transition-all border border-black shadow-md"
                >
                  <span>Book Demo for This Flow</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>

            {/* Bottom Pipeline Ribbon: 5 Sequential Stages (Directly from Reference Image) */}
            <div className="pt-2 space-y-4">
              <div className="text-center">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
                  End-to-End Autonomous Follow-Up Pipeline
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {pipelineSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="group rounded-2xl bg-zinc-50 border border-zinc-300 p-4 text-center hover:border-black transition-all flex flex-col items-center justify-between shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-zinc-400 block mb-0.5">
                        Step {step.step}
                      </span>
                      <h5 className="text-xs font-bold text-black">{step.title}</h5>
                      <p className="text-[11px] text-zinc-500 mt-0.5">{step.subtitle}</p>

                      {idx < pipelineSteps.length - 1 && (
                        <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-zinc-400">
                          &rarr;
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* View Mode 2: Problem vs. Solution Structured Table */
          <div className="mt-14 overflow-x-auto rounded-3xl border border-zinc-300 bg-white shadow-xl text-left">
            <table className="w-full text-xs">
              <thead className="bg-zinc-100 text-black font-mono uppercase tracking-wider border-b border-zinc-300">
                <tr>
                  <th className="py-4 px-6 w-1/3">Traditional Business Problem</th>
                  <th className="py-4 px-6 w-1/2">DevDoes AI Calling Solution</th>
                  <th className="py-4 px-6 w-1/6 text-right">Outcome Metric</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {nodes.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-black shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-black block text-sm mb-1">{item.title}</strong>
                          <p className="text-zinc-600 leading-relaxed font-normal">{item.problem}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                        <div>
                          <p className="text-black font-semibold leading-relaxed mb-1">{item.solution}</p>
                          <p className="text-zinc-500 font-mono text-[11px]">{item.detailSnippet}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-right font-mono">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-black text-white font-bold text-xs">
                        {item.metric}
                      </span>
                      <span className="block text-[10px] text-zinc-500 font-normal mt-0.5">
                        {item.metricLabel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
