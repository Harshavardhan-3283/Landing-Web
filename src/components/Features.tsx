import React from 'react';
import {
  BotMessageSquare,
  MessageCircle,
  CalendarCheck2,
  FileAudio,
  BarChart3,
  Layers,
  Check,
  PhoneCall,
  Play,
  ShieldCheck,
} from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-24 bg-black text-white relative border-t border-white/10 select-none">
      {/* Subtle monochrome dot grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (No "Core Product Architecture" badge per user request) */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Key Features Designed for Conversion &amp; Scale.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-medium max-w-2xl mx-auto">
            Engineered for sub-second conversational voice response, official WhatsApp automation, and clean multi-tenant lead management.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Bento Item 1: AI Voice Calling (Spotlight Wide Card - 7 cols on desktop) */}
          <div className="lg:col-span-7 rounded-2xl bg-zinc-950 border border-white/15 hover:border-blue-500/40 p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold">
                  <BotMessageSquare className="w-6 h-6" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Sub-Second Latency</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">AI Voice Calling</h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 font-normal">
                Automate outbound and inbound lead calls with human-like conversational latency, dynamic branch scripts, and natural accent inflection.
              </p>

              {/* Simulated Live Call Dialogue UI */}
              <div className="rounded-xl bg-black/60 border border-white/10 p-4 space-y-3 font-sans">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono text-zinc-300 font-bold">Active Call · 00:38</span>
                  </div>
                  {/* Waveform visualizer */}
                  <div className="flex items-center gap-0.5">
                    {[8, 16, 22, 14, 26, 12, 20, 10, 18, 12].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}px` }}
                        className="w-1 bg-emerald-400 rounded-full animate-pulse"
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="bg-zinc-900 border border-white/10 p-2.5 rounded-lg text-zinc-200">
                    <span className="text-[10px] font-mono text-blue-400 font-bold block mb-0.5">DevDoes AI</span>
                    &ldquo;Hi Rahul, I noticed you requested details on our AI Calling CRM. Do you have 2 minutes to run through your monthly volume?&rdquo;
                  </div>
                  <div className="bg-blue-950/40 border border-blue-500/20 p-2.5 rounded-lg text-blue-100 ml-4">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-0.5">Prospect</span>
                    &ldquo;Yes, we receive about 500 leads every week from Google Ads.&rdquo;
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-white/10">
                <Check className="w-3.5 h-3.5 text-blue-400" /> Ultra-low Latency (&lt;600ms)
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-white/10">
                <Check className="w-3.5 h-3.5 text-blue-400" /> Custom Knowledge Base
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-white/10">
                <Check className="w-3.5 h-3.5 text-blue-400" /> Auto Redial on Busy
              </span>
            </div>
          </div>

          {/* Bento Item 2: WhatsApp Follow-Ups (5 cols on desktop) */}
          <div className="lg:col-span-5 rounded-2xl bg-zinc-950 border border-white/15 hover:border-emerald-500/40 p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-400 font-semibold">
                  <span>Official WABA API</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">WhatsApp Follow-Ups</h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 font-normal">
                Dispatches automated follow-up messages, brochures, site visit pin links, and consultation summaries from your verified WhatsApp number.
              </p>

              {/* Simulated WhatsApp Bubble */}
              <div className="rounded-xl bg-zinc-900/90 border border-emerald-500/20 p-4 space-y-2.5 font-sans">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                    ✓
                  </div>
                  <span className="text-xs font-bold text-white">Your Business (Verified)</span>
                </div>
                <div className="bg-emerald-950/40 border border-emerald-500/20 p-3 rounded-lg text-xs text-zinc-200 space-y-2">
                  <p>
                    Hey Rahul! Thanks for speaking with our AI team. Here is your scheduled consultation pass and product brochure 📎
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/20 text-emerald-300 text-[11px] font-mono font-bold">
                    📄 DevDoes_Overview_2026.pdf
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-white/10">
                <Check className="w-3.5 h-3.5 text-emerald-400" /> Verified WABA
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-white/10">
                <Check className="w-3.5 h-3.5 text-emerald-400" /> Rich Media Delivery
              </span>
            </div>
          </div>

          {/* Bento Item 3: Appointment Scheduling (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl bg-zinc-950 border border-white/15 hover:border-indigo-500/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold mb-4">
                <CalendarCheck2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Appointment Scheduling</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5">
                Locks in slots directly into Google Calendar, Outlook, and Cal.com with zero double-booking conflicts.
              </p>

              {/* Slot selector chips */}
              <div className="space-y-1.5">
                <div className="p-2.5 rounded-lg bg-indigo-950/40 border border-indigo-500/30 flex items-center justify-between text-xs">
                  <span className="font-mono text-indigo-200 font-bold">10:30 AM · Tomorrow</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">Confirmed ✓</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono">02:00 PM · Tomorrow</span>
                  <span className="text-[10px] font-mono text-zinc-500">Available</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-indigo-400" /> Direct Sync</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-indigo-400" /> SMS Alerts</span>
            </div>
          </div>

          {/* Bento Item 4: Call Recordings and History (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl bg-zinc-950 border border-white/15 hover:border-amber-500/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold mb-4">
                <FileAudio className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Call Recordings &amp; History</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5">
                100% audio recordings, word-for-word spoken transcripts, and structured sentiment tags.
              </p>

              {/* Compact Audio Scrubber */}
              <div className="rounded-xl bg-zinc-900 border border-white/10 p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-500 text-black flex items-center justify-center">
                    <Play className="w-3 h-3 fill-black ml-0.5" />
                  </div>
                  <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-amber-400 rounded-full" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">01:24</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono pt-1 text-zinc-400">
                  <span>Sentiment:</span>
                  <span className="text-emerald-400 font-bold">94% High Intent</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-amber-400" /> Full Transcripts</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-amber-400" /> Audit Vault</span>
            </div>
          </div>

          {/* Bento Item 5: Lead Management & Reports (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl bg-zinc-950 border border-white/15 hover:border-cyan-500/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-11 h-11 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold mb-4">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Lead Reports &amp; Analytics</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5">
                Real-time qualification funnels, contact attempt logs, and conversion reports.
              </p>

              {/* Stat metric grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/10 text-center">
                  <span className="text-lg font-black text-cyan-400 block">&lt; 60s</span>
                  <span className="text-[10px] text-zinc-400 font-mono">Response Time</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/10 text-center">
                  <span className="text-lg font-black text-emerald-400 block">70%</span>
                  <span className="text-[10px] text-zinc-400 font-mono">Time Saved</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-cyan-400" /> Funnel Reports</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-cyan-400" /> CRM Sync</span>
            </div>
          </div>

          {/* Bento Item 6: Multi-Client & Branch Management (Full width 12 cols banner) */}
          <div className="lg:col-span-12 rounded-2xl bg-zinc-950 border border-white/15 hover:border-purple-500/40 p-6 sm:p-8 transition-all duration-300 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30 flex items-center justify-center font-bold shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Multi-Client &amp; Branch Management</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Provide separate client workspaces with an independent admin portal for multi-branch organizations, franchise networks, and agencies with role-based access control.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-zinc-900 text-zinc-200 border border-white/15">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>Tenant Isolation</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-zinc-900 text-zinc-200 border border-white/15">
                <Check className="w-4 h-4 text-purple-400" />
                <span>Role Permissions</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-zinc-900 text-zinc-200 border border-white/15">
                <Check className="w-4 h-4 text-purple-400" />
                <span>Agency Ready</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
