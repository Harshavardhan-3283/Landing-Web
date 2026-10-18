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
  Phone,
  PhoneOff,
  Star,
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
      badge: 'Sub-Minute Outreach',
      badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/30',
      icon: PhoneCall,
      iconColor: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
      problem: 'Website enquiries remain unanswered; sales reps take an average of 42+ hours to contact inbound leads.',
      solution: 'Triggers an autonomous AI voice call to the lead in under 60 seconds, answering questions from your business knowledge base.',
      metric: '< 60s Contact Time',
      metricColor: 'text-blue-600 bg-blue-50 border-blue-200',
      metricLabel: 'Zero Dialing Delay',
      detailSnippet: 'SIP telephony auto-dials the prospect while their buying intent is at its peak.',
    },
    {
      id: 'lead-qualified',
      title: '2. Lead Intent Qualification',
      badge: 'Score: 94% High Intent',
      badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30',
      icon: UserCheck,
      iconColor: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
      problem: 'Reps waste up to 4 hours daily dialing unanswered calls, bad numbers, and non-serious tyre-kickers.',
      solution: 'AI conversationally screens intent, budget, timeline, and requirements, tagging outcomes with structured precision.',
      metric: '70% Manual Time Saved',
      metricColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      metricLabel: 'Automated Lead Vetting',
      detailSnippet: 'Structured qualification metrics directly synchronized to your CRM records.',
    },
    {
      id: 'appointment-booked',
      title: '3. Appointment Scheduling',
      badge: 'Calendar Confirmed',
      badgeColor: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/30',
      icon: CalendarCheck,
      iconColor: 'bg-indigo-500/15 text-indigo-600 border-indigo-500/30',
      problem: 'Appointments are missed or poorly tracked, resulting in double bookings and high consultation no-show rates.',
      solution: 'AI negotiates convenient times, checks real-time calendar availability, and locks in appointment or callback slots.',
      metric: '0 Double Bookings',
      metricColor: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      metricLabel: 'Direct Calendar Sync',
      detailSnippet: 'Syncs with Google Calendar, Outlook, and Cal.com with automated reminders.',
    },
    {
      id: 'whatsapp-audit',
      title: '4. WhatsApp Follow-Up & Audit',
      badge: 'Delivered via WABA',
      badgeColor: 'bg-emerald-600/10 text-emerald-700 border-emerald-600/30',
      icon: MessageSquare,
      iconColor: 'bg-emerald-600/15 text-emerald-700 border-emerald-600/30',
      problem: 'Businesses lack visibility into what happened on the call, with zero recordings or standardized follow-ups.',
      solution: 'Sends instant WhatsApp brochures, site visit pin links, and stores 100% audio recordings and spoken transcripts.',
      metric: '100% Audit Trail',
      metricColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      metricLabel: 'Transcripts & Recordings',
      detailSnippet: 'Sent from your verified WhatsApp Business number with complete telemetry.',
    },
  ];

  const pipelineSteps = [
    {
      title: 'Enquiry Received',
      subtitle: 'Website Inbound',
      icon: PhoneCall,
      color: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
      step: '01',
    },
    {
      title: 'AI Conversation',
      subtitle: 'Autonomous Speech',
      icon: Bot,
      color: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
      step: '02',
    },
    {
      title: 'Lead Qualification',
      subtitle: 'Intent & Budget',
      icon: TrendingUp,
      color: 'bg-indigo-500/15 text-indigo-600 border-indigo-500/30',
      step: '03',
    },
    {
      title: 'Slot Confirmed',
      subtitle: 'Calendar Booked',
      icon: CalendarCheck,
      color: 'bg-amber-500/15 text-amber-600 border-amber-500/30',
      step: '04',
    },
    {
      title: 'WhatsApp Follow-Up',
      subtitle: 'Audit & Records',
      icon: FileAudio,
      color: 'bg-emerald-600/15 text-emerald-700 border-emerald-600/30',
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-bold text-blue-600 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>The Problem &amp; The AI Solution</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight leading-[1.12]">
            Every Missed Follow-Up Is a Missed Opportunity.{' '}
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent font-extrabold mt-1">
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

        {/* View Mode 1: Central AI Hub Diagram */}
        {viewMode === 'flow' ? (
          <div className="mt-14 space-y-12">
            {/* Main Interactive Diagram Canvas */}
            <div className="relative rounded-3xl bg-zinc-50 border border-zinc-300 p-6 sm:p-12 shadow-xl overflow-hidden">
              {/* Connecting circuit lines SVG overlay with emerald & cyan accent */}
              <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
              >
                <path
                  d="M 280 150 C 380 150, 420 300, 500 300"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
                <path
                  d="M 280 450 C 380 450, 420 300, 500 300"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
                <path
                  d="M 500 300 C 580 300, 620 150, 720 150"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
                <path
                  d="M 500 300 C 580 300, 620 450, 720 450"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
              </svg>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                {/* Left Column: Top-Left & Bottom-Left Cards */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Card 1: Instant AI Voice Call (With Accept/Decline Phone Buttons from Reference) */}
                  <div
                    onClick={() => setActiveNode(0)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left bg-white shadow-sm ${
                      activeNode === 0
                        ? 'border-blue-500 ring-2 ring-blue-500/30 shadow-lg scale-[1.02]'
                        : 'border-zinc-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-600 border border-blue-500/30 flex items-center justify-center font-bold">
                          <PhoneCall className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-black leading-tight">Incoming Lead</h4>
                          <span className="text-[10px] text-zinc-500 font-mono">Web Form Trigger</span>
                        </div>
                      </div>

                      {/* Phone Accept / Decline Buttons (Visual cue matching reference image) */}
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                          <Phone className="w-3 h-3" />
                        </div>
                        <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-sm">
                          <PhoneOff className="w-3 h-3" />
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                      {nodes[0].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-500">Contact Time:</span>
                      <span className="font-bold text-blue-600 px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                        {nodes[0].metric}
                      </span>
                    </div>
                  </div>

                  {/* Card 2: Lead Intent Qualification (With 92% Badge from Reference) */}
                  <div
                    onClick={() => setActiveNode(1)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left bg-white shadow-sm ${
                      activeNode === 1
                        ? 'border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg scale-[1.02]'
                        : 'border-zinc-300 hover:border-emerald-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 flex items-center justify-center font-bold">
                          <UserCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-black leading-tight">Lead Qualified</h4>
                          <span className="text-[10px] text-emerald-600 font-bold font-mono">Score: 94% Intent</span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ✓ AI Qualified
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                      {nodes[1].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-500">Efficiency Gain:</span>
                      <span className="font-bold text-emerald-600 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200">
                        {nodes[1].metric}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Center Node: The AI Voice Agent Core Mascot (With Glowing Green Rings from Reference) */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center py-6 text-center">
                  <div className="relative group cursor-pointer">
                    {/* Concentric pulsing emerald acoustic rings */}
                    <div className="absolute -inset-4 rounded-full border-2 border-emerald-500/40 animate-ping opacity-35"></div>
                    <div className="absolute -inset-8 rounded-full border border-emerald-500/30 bg-emerald-500/5"></div>
                    <div className="absolute -inset-14 rounded-full border border-emerald-500/15 hidden sm:block"></div>

                    {/* Central Sphere Mascot with Emerald Gradient Aura */}
                    <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-emerald-500 via-teal-600 to-emerald-700 text-white border-4 border-white shadow-2xl shadow-emerald-500/35 flex flex-col items-center justify-center p-4 transition-transform duration-300 group-hover:scale-105">
                      <div className="w-16 h-16 rounded-full bg-white text-emerald-600 flex items-center justify-center mb-2 shadow-inner">
                        <Bot className="w-9 h-9 text-emerald-600" />
                      </div>
                      <span className="text-xs font-black tracking-wider uppercase font-mono text-white">
                        DevDoes AI
                      </span>
                      <span className="text-[10px] text-emerald-100 font-mono mt-0.5 font-semibold">
                        Autonomous Voice
                      </span>
                    </div>

                    {/* Acoustic Soundwave Pill Underneath with Emerald Accents */}
                    <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-emerald-400 shadow-md shadow-emerald-500/15">
                      <Volume2 className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                      <div className="flex items-center gap-0.5">
                        {[10, 18, 14, 22, 12, 20, 16, 12, 18, 10].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}px` }}
                            className="w-0.5 bg-emerald-600 rounded-full"
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-emerald-700 ml-1">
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
                  {/* Card 3: Appointment Scheduling (Indigo / Violet Priority) */}
                  <div
                    onClick={() => setActiveNode(2)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left bg-white shadow-sm ${
                      activeNode === 2
                        ? 'border-indigo-500 ring-2 ring-indigo-500/30 shadow-lg scale-[1.02]'
                        : 'border-zinc-300 hover:border-indigo-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-600 border border-indigo-500/30 flex items-center justify-center font-bold">
                          <CalendarCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-black leading-tight">Appointment Booked</h4>
                          <span className="text-[10px] text-zinc-500 font-mono">Cal / Outlook Synced</span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {nodes[2].badge}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                      {nodes[2].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-500">Calendar Sync:</span>
                      <span className="font-bold text-indigo-600 px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                        {nodes[2].metric}
                      </span>
                    </div>
                  </div>

                  {/* Card 4: WhatsApp Follow-Up & Feedback (With Stars & Green from Reference) */}
                  <div
                    onClick={() => setActiveNode(3)}
                    className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left bg-white shadow-sm ${
                      activeNode === 3
                        ? 'border-emerald-600 ring-2 ring-emerald-600/30 shadow-lg scale-[1.02]'
                        : 'border-zinc-300 hover:border-emerald-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-emerald-600/15 text-emerald-700 border border-emerald-600/30 flex items-center justify-center font-bold">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-black leading-tight">WhatsApp Follow-Up</h4>
                          <div className="flex items-center gap-1 mt-0.5">
                            <div className="flex text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <span className="text-[10px] font-mono text-emerald-700 font-bold">5.0 Verified</span>
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        WABA Verified
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                      {nodes[3].solution}
                    </p>

                    <div className="mt-3 pt-3 border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-500">Audit Coverage:</span>
                      <span className="font-bold text-emerald-700 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200">
                        {nodes[3].metric}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Inspector Deep-Dive Bar with Priority Crimson Alert & Emerald Check */}
              <div className="mt-8 p-5 rounded-2xl bg-zinc-100 border border-zinc-300 text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-sans">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-start gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-500/15 text-rose-600 border border-rose-500/30 shrink-0 mt-0.5">
                      The Problem
                    </span>
                    <span className="text-xs text-zinc-800 font-medium leading-relaxed">
                      {nodes[activeNode].problem}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-700 border border-emerald-500/30 shrink-0 mt-0.5">
                      AI Solution
                    </span>
                    <span className="text-xs text-black font-bold leading-relaxed">
                      {nodes[activeNode].detailSnippet}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 transition-all border border-blue-400/30 shadow-md shadow-blue-500/25"
                >
                  <span>Experience This Live</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>

            {/* Bottom Pipeline Ribbon: 5 Sequential Stages with Priority Color Accents */}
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
                      className="group rounded-2xl bg-white border border-zinc-200 p-4 text-center hover:border-black transition-all flex flex-col items-center justify-between shadow-sm"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform ${step.color} border`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-zinc-400 block mb-0.5">
                        Step {step.step}
                      </span>
                      <h5 className="text-xs font-bold text-black">{step.title}</h5>
                      <p className="text-[11px] text-zinc-500 mt-0.5">{step.subtitle}</p>

                      {idx < pipelineSteps.length - 1 && (
                        <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 font-mono">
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
          /* View Mode 2: Problem vs. Solution Structured Table with Crimson & Emerald Accents */
          <div className="mt-14 overflow-x-auto rounded-3xl border border-zinc-300 bg-white shadow-xl text-left">
            <table className="w-full text-xs">
              <thead className="bg-zinc-100 text-black font-mono uppercase tracking-wider border-b border-zinc-300">
                <tr>
                  <th className="py-4 px-6 w-1/3 text-rose-700">Traditional Business Problem</th>
                  <th className="py-4 px-6 w-1/2 text-emerald-800">DevDoes AI Calling Solution</th>
                  <th className="py-4 px-6 w-1/6 text-right">Outcome Metric</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {nodes.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-black block text-sm mb-1">{item.title}</strong>
                          <p className="text-zinc-600 leading-relaxed font-normal">{item.problem}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-black font-semibold leading-relaxed mb-1">{item.solution}</p>
                          <p className="text-zinc-500 font-mono text-[11px]">{item.detailSnippet}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-right font-mono">
                      <span className={`inline-block px-2.5 py-1 rounded-md font-bold text-xs border ${item.metricColor}`}>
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
