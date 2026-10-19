import React from 'react';
import {
  PhoneCall,
  MessageCircle,
  CalendarCheck2,
  FileAudio,
  BarChart3,
  Play,
  FileText,
  Check,
} from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-24 bg-black text-white relative border-t border-white/10 select-none">
      {/* Subtle monochrome dot grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Key Features Designed for Conversion &amp; Scale.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-medium max-w-2xl mx-auto">
            Engineered for sub-second conversational voice response, official WhatsApp automation, and clean lead management.
          </p>
        </div>

        {/* 5 Equal Feature Cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {/* Card 1: AI Voice Calling */}
          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-2xl bg-zinc-950 border border-white/15 hover:border-blue-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl group text-left">
            <div>
              {/* Header: Icon + Heading + Tagline */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 uppercase tracking-wider">
                  &lt; 600ms Voice
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1.5">
                AI Voice Calling
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-snug mb-5">
                Autonomous outbound lead calls with natural human cadence, instant answer handling, and zero dialer delay.
              </p>

              {/* Example: Live Call Dialogue */}
              <div className="rounded-xl bg-black/70 border border-white/10 p-3.5 space-y-2.5 font-sans">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-mono text-zinc-300 font-bold">Live Call · 00:34</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[8, 16, 22, 14, 24, 12, 18, 10].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}px` }}
                        className="w-0.5 bg-emerald-400 rounded-full"
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="bg-zinc-900 border border-white/10 p-2.5 rounded-lg text-zinc-200">
                    <span className="text-[10px] font-mono text-blue-400 font-bold block mb-0.5">DevDoes AI</span>
                    &ldquo;Hi Rahul! I saw you requested details on DevDoes Calling CRM. Do you have 2 minutes to verify your workflow?&rdquo;
                  </div>
                  <div className="bg-blue-950/40 border border-blue-500/20 p-2.5 rounded-lg text-blue-100 ml-3">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-0.5">Prospect</span>
                    &ldquo;Yes, we receive around 500 leads every week from Google Ads.&rdquo;
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-blue-400" /> Human Inflection</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-blue-400" /> Custom Scripts</span>
            </div>
          </div>

          {/* Card 2: WhatsApp Follow-ups */}
          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-2xl bg-zinc-950 border border-white/15 hover:border-emerald-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl group text-left">
            <div>
              {/* Header: Icon + Heading + Tagline */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider">
                  Verified WABA
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1.5">
                WhatsApp Follow-Ups
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-snug mb-5">
                Automated instant messaging through your official WhatsApp Business number with brochures and confirmations.
              </p>

              {/* Example: WhatsApp Message Bubble */}
              <div className="rounded-xl bg-black/70 border border-emerald-500/20 p-3.5 space-y-2.5 font-sans">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                    <span className="text-[11px] font-bold text-white">DevDoes Assistant</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">Official WABA</span>
                </div>

                <div className="bg-emerald-950/30 border border-emerald-500/20 p-3 rounded-lg text-xs text-zinc-200 space-y-2">
                  <p className="leading-relaxed">
                    &ldquo;Hi Rahul! Thanks for speaking with our AI team. Here is your demo pass and company overview brochure.&rdquo;
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono font-bold">
                    <FileText className="w-3.5 h-3.5 text-emerald-400" />
                    <span>DevDoes_Overview.pdf</span>
                  </div>
                  <div className="text-right text-[10px] font-mono text-emerald-400 font-semibold">
                    10:32 AM · Delivered ✓✓
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-emerald-400" /> Rich Media Delivery</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-emerald-400" /> Instant Trigger</span>
            </div>
          </div>

          {/* Card 3: Appointment Scheduling */}
          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-2xl bg-zinc-950 border border-white/15 hover:border-indigo-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl group text-left">
            <div>
              {/* Header: Icon + Heading + Tagline */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold">
                  <CalendarCheck2 className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 uppercase tracking-wider">
                  0 Double Bookings
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1.5">
                Appointment Scheduling
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-snug mb-5">
                Organize appointment requests and scheduled callbacks directly into Google Calendar, Outlook, and Cal.com.
              </p>

              {/* Example: Calendar Slot Picker */}
              <div className="rounded-xl bg-black/70 border border-white/10 p-3.5 space-y-2.5 font-sans">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono text-zinc-400">
                  <span>Google &amp; Outlook Synced</span>
                  <span className="text-indigo-400 font-bold">Real-Time</span>
                </div>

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
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-indigo-400" /> Direct Calendar Sync</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-indigo-400" /> SMS &amp; Email Alerts</span>
            </div>
          </div>

          {/* Card 4: Call and Recording History */}
          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-2xl bg-zinc-950 border border-white/15 hover:border-amber-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl group text-left">
            <div>
              {/* Header: Icon + Heading + Tagline */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
                  <FileAudio className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-wider">
                  Full Audit Vault
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1.5">
                Call &amp; Recording History
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-snug mb-5">
                Review 100% audio recordings, sentiment signals, and searchable word-for-word spoken transcripts.
              </p>

              {/* Example: Audio Scrubber & Transcript */}
              <div className="rounded-xl bg-black/70 border border-white/10 p-3.5 space-y-2.5 font-sans">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-500 text-black flex items-center justify-center shrink-0">
                    <Play className="w-3 h-3 fill-black ml-0.5" />
                  </div>
                  <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="w-3/5 h-full bg-amber-400 rounded-full" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 shrink-0">01:24 / 02:45</span>
                </div>

                <div className="bg-zinc-900 border border-white/10 p-2.5 rounded-lg text-xs space-y-1">
                  <span className="text-[10px] font-mono text-zinc-400 block">[00:18] Spoken Transcript:</span>
                  <p className="text-zinc-300 text-[11px] italic">
                    &ldquo;We need automated follow-ups for our Bangalore sales branch.&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono pt-1 text-zinc-400">
                  <span>Sentiment Analysis:</span>
                  <span className="text-emerald-400 font-bold">94% High Intent ✓</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-amber-400" /> Audio Playback</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-amber-400" /> Searchable Transcripts</span>
            </div>
          </div>

          {/* Card 5: Lead Reports and Analytics */}
          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-2xl bg-zinc-950 border border-white/15 hover:border-cyan-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl group text-left">
            <div>
              {/* Header: Icon + Heading + Tagline */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase tracking-wider">
                  Live Funnel
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1.5">
                Lead Reports &amp; Analytics
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-snug mb-5">
                Monitor real-time qualification funnels, contact attempt logs, resolution rates, and sales telemetry.
              </p>

              {/* Example: Analytics Metrics & Funnel Bar */}
              <div className="rounded-xl bg-black/70 border border-white/10 p-3.5 space-y-2.5 font-sans">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-white/10 text-center">
                    <span className="text-base font-black text-cyan-400 block">&lt; 60s</span>
                    <span className="text-[9px] text-zinc-400 font-mono">Response Time</span>
                  </div>
                  <div className="p-2 rounded-lg bg-zinc-900 border border-white/10 text-center">
                    <span className="text-base font-black text-emerald-400 block">70%</span>
                    <span className="text-[9px] text-zinc-400 font-mono">Dialing Saved</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/10 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>Weekly Funnel:</span>
                    <span className="text-emerald-400 font-bold">98.2% Answer Rate</span>
                  </div>
                  <p className="text-zinc-300 font-mono text-[10px]">
                    520 Inbound &rarr; 412 Qualified &rarr; 186 Booked
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-cyan-400" /> Conversion Telemetry</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-cyan-400" /> Instant CRM Webhooks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
