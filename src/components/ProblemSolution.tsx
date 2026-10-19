import React, { useState } from 'react';
import {
  PhoneCall,
  CalendarCheck,
  MessageSquare,
  CheckCircle2,
  UserCheck,
  Phone,
  PhoneOff,
  ArrowRight,
  XCircle,
  Sparkles,
} from 'lucide-react';

interface ProblemSolutionProps {
  onOpenDemo?: () => void;
}

export const ProblemSolution: React.FC<ProblemSolutionProps> = ({ onOpenDemo }) => {
  const [viewMode, setViewMode] = useState<'flow' | 'comparison'>('flow');

  const nodes = [
    {
      id: 'incoming-call',
      title: '1. Instant AI Voice Call',
      badge: 'Sub-Minute Outreach',
      badgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
      icon: PhoneCall,
      iconColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
      problem: 'Website enquiries remain unanswered; sales reps take an average of 42+ hours to contact inbound leads.',
      solution: 'Triggers an autonomous AI voice call to the lead in under 60 seconds, answering questions from your business knowledge base.',
      metric: '< 60s Contact Time',
      metricColor: 'text-blue-400 bg-blue-950/60 border-blue-800/60',
      metricLabel: 'Zero Dialing Delay',
      detailSnippet: 'SIP telephony auto-dials the prospect while their buying intent is at its peak.',
    },
    {
      id: 'lead-qualified',
      title: '2. Lead Intent Qualification',
      badge: 'Score: 94% High Intent',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      icon: UserCheck,
      iconColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      problem: 'Reps waste up to 4 hours daily dialing unanswered calls, bad numbers, and non-serious tyre-kickers.',
      solution: 'AI conversationally screens intent, budget, timeline, and requirements, tagging outcomes with structured precision.',
      metric: '70% Manual Time Saved',
      metricColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60',
      metricLabel: 'Automated Lead Vetting',
      detailSnippet: 'Structured qualification metrics directly synchronized to your CRM records.',
    },
    {
      id: 'appointment-booked',
      title: '3. Appointment Scheduling',
      badge: 'Calendar Confirmed',
      badgeColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
      icon: CalendarCheck,
      iconColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
      problem: 'Appointments are missed or poorly tracked, resulting in double bookings and high consultation no-show rates.',
      solution: 'AI negotiates convenient times, checks real-time calendar availability, and locks in appointment or callback slots.',
      metric: '0 Double Bookings',
      metricColor: 'text-indigo-400 bg-indigo-950/60 border-indigo-800/60',
      metricLabel: 'Direct Calendar Sync',
      detailSnippet: 'Syncs with Google Calendar, Outlook, and Cal.com with automated reminders.',
    },
    {
      id: 'whatsapp-audit',
      title: '4. WhatsApp Follow-Up & Audit',
      badge: 'Delivered via WABA',
      badgeColor: 'bg-emerald-600/15 text-emerald-400 border-emerald-600/30',
      icon: MessageSquare,
      iconColor: 'bg-emerald-600/15 text-emerald-400 border-emerald-600/30',
      problem: 'Businesses lack visibility into what happened on the call, with zero recordings or standardized follow-ups.',
      solution: 'Sends instant WhatsApp brochures, site visit pin links, and stores 100% audio recordings and spoken transcripts.',
      metric: '100% Audit Trail',
      metricColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60',
      metricLabel: 'Transcripts & Recordings',
      detailSnippet: 'Sent from your verified WhatsApp Business number with complete telemetry.',
    },
  ];

  return (
    <section
      id="problem-solution"
      className="pt-10 sm:pt-12 lg:pt-14 pb-4 sm:pb-6 lg:pb-8 bg-black text-white relative border-t border-white/10 select-none overflow-hidden"
    >
      {/* Subtle dark dot grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 flex flex-col justify-center">
        {/* Section Header (Shifted down side) */}
        <div className="text-center max-w-4xl mx-auto space-y-3 pt-2 sm:pt-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
            Every Missed Follow-Up Is a Missed Opportunity.{' '}
            <span className="block bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent font-extrabold mt-1.5">
              Meet Your AI-Powered Calling Assistant.
            </span>
          </h2>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-zinc-900 border border-white/15 text-xs font-bold mt-3.5">
            <button
              type="button"
              onClick={() => setViewMode('flow')}
              className={`px-4 py-1.5 rounded-lg transition-all ${
                viewMode === 'flow'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Interactive AI Hub Architecture
            </button>
            <button
              type="button"
              onClick={() => setViewMode('comparison')}
              className={`px-4 py-1.5 rounded-lg transition-all ${
                viewMode === 'comparison'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Problem vs. Solution Table
            </button>
          </div>
        </div>

        {/* View Mode 1: Central AI Hub Diagram */}
        {viewMode === 'flow' ? (
          <div className="mt-5 sm:mt-7">
            {/* Main Interactive Diagram Canvas */}
            <div className="relative">
              {/* Long connecting circuit lines SVG overlay with emerald dashed threads */}
              <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
              >
                <path
                  d="M 310 130 C 390 130, 430 300, 480 300"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
                <path
                  d="M 310 470 C 390 470, 430 300, 480 300"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
                <path
                  d="M 520 300 C 570 300, 610 130, 690 130"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
                <path
                  d="M 520 300 C 570 300, 610 470, 690 470"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="opacity-60"
                />
              </svg>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center relative z-10 py-4">
                {/* Left Column: Pushed to far left with balanced vertical gap */}
                <div className="lg:col-span-4 flex flex-col items-start space-y-10 sm:space-y-12 lg:space-y-14 xl:space-y-16 w-full max-w-lg lg:max-w-[430px] xl:max-w-[470px]">
                  {/* Card 1: Instant AI Voice Call */}
                  <div className="p-5 sm:p-6 rounded-2xl border border-white/15 hover:border-blue-400 transition-all text-left bg-zinc-950/90 shadow-xl w-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold shrink-0">
                          <PhoneCall className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 block">
                            Step 01
                          </span>
                          <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                            01. Incoming Lead
                          </h4>
                        </div>
                      </div>

                      {/* Phone Accept / Decline Buttons */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                          <Phone className="w-3 h-3" />
                        </div>
                        <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-sm">
                          <PhoneOff className="w-3 h-3" />
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {nodes[0].solution}
                    </p>
                  </div>

                  {/* Card 2: Lead Intent Qualification */}
                  <div className="p-5 sm:p-6 rounded-2xl border border-white/15 hover:border-emerald-400 transition-all text-left bg-zinc-950/90 shadow-xl w-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold shrink-0">
                          <UserCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
                            Step 02
                          </span>
                          <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                            02. Lead Intent Qualification
                          </h4>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {nodes[1].solution}
                    </p>
                  </div>
                </div>

                {/* Center Node: Generous space allowing long middle threads */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center py-6 text-center">
                  <div className="relative group flex flex-col items-center">
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border border-zinc-200/80 shadow-2xl shadow-black/50 flex items-center justify-center p-3 transition-transform duration-300 group-hover:scale-105">
                      {/* 6 Centered Waveform Bars (Exact Match to User Reference) */}
                      <div className="flex items-center justify-center gap-1.5 sm:gap-2 h-11 sm:h-12 w-full">
                        <span
                          className="w-1.5 sm:w-2 rounded-full bg-zinc-900 animate-waveform-1"
                          style={{ height: '26%' }}
                        />
                        <span
                          className="w-1.5 sm:w-2 rounded-full bg-zinc-900 animate-waveform-2"
                          style={{ height: '64%' }}
                        />
                        <span
                          className="w-1.5 sm:w-2 rounded-full bg-zinc-900 animate-waveform-3"
                          style={{ height: '32%' }}
                        />
                        <span
                          className="w-1.5 sm:w-2 rounded-full bg-zinc-900 animate-waveform-4"
                          style={{ height: '100%' }}
                        />
                        <span
                          className="w-1.5 sm:w-2 rounded-full bg-zinc-900 animate-waveform-5"
                          style={{ height: '55%' }}
                        />
                        <span
                          className="w-1.5 sm:w-2 rounded-full bg-zinc-900 animate-waveform-6"
                          style={{ height: '26%' }}
                        />
                      </div>
                    </div>

                    <div className="mt-2.5 text-center">
                      <span className="text-[11px] font-black tracking-wider uppercase font-mono text-white block">
                        DevDoes AI
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono block mt-0.5 font-medium">
                        Voice Engine
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Pushed to far right with balanced vertical gap */}
                <div className="lg:col-span-4 flex flex-col items-end space-y-10 sm:space-y-12 lg:space-y-14 xl:space-y-16 w-full max-w-lg lg:max-w-[430px] xl:max-w-[470px] lg:ml-auto">
                  {/* Card 3: Appointment Scheduling */}
                  <div className="p-5 sm:p-6 rounded-2xl border border-white/15 hover:border-indigo-400 transition-all text-left bg-zinc-950/90 shadow-xl w-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold shrink-0">
                          <CalendarCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-400 block">
                            Step 03
                          </span>
                          <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                            03. Appointment Scheduling
                          </h4>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {nodes[2].solution}
                    </p>
                  </div>

                  {/* Card 4: WhatsApp Follow-Up & Feedback */}
                  <div className="p-5 sm:p-6 rounded-2xl border border-white/15 hover:border-emerald-500 transition-all text-left bg-zinc-950/90 shadow-xl w-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-emerald-600/15 text-emerald-400 border border-emerald-600/30 flex items-center justify-center font-bold shrink-0">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
                            Step 04
                          </span>
                          <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                            04. WhatsApp Follow-Up
                          </h4>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {nodes[3].solution}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* View Mode 2: Problem vs. Solution Professional Comparison Matrix */
          <div className="mt-8 sm:mt-10">
            {/* Desktop Comparison Table (md and up) */}
            <div className="hidden md:block rounded-3xl border border-white/15 bg-zinc-950/90 shadow-2xl overflow-hidden backdrop-blur-sm text-left">
              {/* Header Bar */}
              <div className="grid grid-cols-12 bg-zinc-900/95 border-b border-white/15 px-8 py-4.5 text-xs font-mono uppercase tracking-wider items-center">
                <div className="col-span-4 flex items-center gap-2.5 text-rose-400 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  <span>Traditional Business Bottleneck</span>
                </div>
                <div className="col-span-5 flex items-center gap-2.5 text-emerald-400 font-bold pl-6 border-l border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span>DevDoes AI Calling Solution</span>
                </div>
                <div className="col-span-3 text-right text-zinc-300 font-bold pl-6 border-l border-white/10">
                  <span>Measured Business Impact</span>
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-white/10">
                {nodes.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 px-8 py-6 items-center hover:bg-zinc-900/40 transition-colors group/row"
                    >
                      {/* Left: Traditional Problem */}
                      <div className="col-span-4 pr-6">
                        <div className="flex items-start gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                            <XCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[11px] font-mono font-bold text-rose-400 uppercase tracking-wider">
                                Step 0{idx + 1}
                              </span>
                              <span className="text-zinc-500 text-xs">/</span>
                              <span className="text-[11px] font-mono text-zinc-400">Manual Process</span>
                            </div>
                            <h4 className="text-base font-bold text-white mb-1.5 leading-snug">
                              {item.title.replace(/^\d+\.\s*/, '')}
                            </h4>
                            <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed font-normal">
                              {item.problem}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Middle: DevDoes AI Solution */}
                      <div className="col-span-5 px-6 border-l border-white/10">
                        <div className="flex items-start gap-3.5">
                          <div className={`w-10 h-10 rounded-xl ${item.iconColor} flex items-center justify-center shrink-0 mt-0.5 font-bold`}>
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2.5 mb-1.5">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>Autonomous AI</span>
                              </span>
                              <span className="text-[11px] font-mono text-zinc-400 font-medium">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-sm text-zinc-100 font-semibold leading-relaxed mb-2.5">
                              {item.solution}
                            </p>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300">
                              <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                              <span>{item.detailSnippet}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Outcome KPI Metric */}
                      <div className="col-span-3 pl-6 text-right flex flex-col items-end justify-center border-l border-white/10">
                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono font-bold text-sm bg-zinc-900 border border-white/15 text-white shadow-sm mb-1.5">
                          <span className="text-emerald-400 font-black text-base">{item.metric}</span>
                        </div>
                        <span className="text-xs font-mono text-zinc-400 font-medium">
                          {item.metricLabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Conversion Action Bar */}
              <div className="bg-zinc-900/70 border-t border-white/10 px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs sm:text-sm text-zinc-300 font-medium">
                    Turn-key deployment in <strong className="text-white">under 24 hours</strong> with full CRM &amp; telephony integration.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-lg cursor-pointer shrink-0"
                >
                  <span>Book Free Setup Demo</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </div>
            </div>

            {/* Mobile Stacked Comparative Cards (< md screens, no horizontal scroll) */}
            <div className="space-y-4 block md:hidden text-left">
              {nodes.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/15 bg-zinc-950 p-5 shadow-xl space-y-4"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg ${item.iconColor} flex items-center justify-center font-bold`}>
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold text-white">
                          Step 0{idx + 1}: {item.title.replace(/^\d+\.\s*/, '')}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-zinc-900 border border-white/15 text-emerald-400">
                        {item.metric}
                      </span>
                    </div>

                    {/* Traditional Problem */}
                    <div className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/20 text-xs text-zinc-300 space-y-1">
                      <div className="flex items-center gap-1.5 text-rose-400 font-bold uppercase tracking-wider text-[10px] font-mono">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Traditional Bottleneck</span>
                      </div>
                      <p className="leading-relaxed font-normal">{item.problem}</p>
                    </div>

                    {/* DevDoes Solution */}
                    <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-zinc-200 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[10px] font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>DevDoes AI Solution</span>
                      </div>
                      <p className="font-semibold leading-relaxed text-white">{item.solution}</p>
                      <p className="text-[11px] font-mono text-zinc-400 pt-0.5">{item.detailSnippet}</p>
                    </div>
                  </div>
                );
              })}

              {/* Mobile CTA */}
              <button
                type="button"
                onClick={onOpenDemo}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-md cursor-pointer mt-4"
              >
                <span>Book Free Setup Demo</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
