import React from 'react';
import {
  ArrowRight,
  PhoneCall,
  Play,
  Zap,
  CalendarCheck,
  BarChart2,
  CheckCircle2,
  Clock,
  Sparkles,
  Volume2,
} from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemo }) => {
  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#how-it-works');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-[#07090e]"
    >
      {/* Background ambient lighting and grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/15 to-purple-600/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & Conversions */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm text-xs font-medium text-blue-300">
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Next-Gen Autonomous Calling CRM</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              <span className="text-slate-400">Zero Manual Dialing</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Never Miss a Lead.{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Let AI Handle the Follow-Up.
              </span>
            </h1>

            {/* Supporting Subtext */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Turn website enquiries into meaningful conversations with AI-powered voice calls, automated WhatsApp follow-ups, and intelligent appointment scheduling — all from one platform.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 shadow-xl shadow-blue-600/25 hover:shadow-blue-600/40 border border-blue-400/40 transition-all duration-200 active:scale-[0.98]"
              >
                <PhoneCall className="w-4 h-4 text-blue-200" />
                <span>Book a Free Demo</span>
                <ArrowRight className="w-4 h-4 text-blue-200" />
              </button>

              <a
                href="#how-it-works"
                onClick={scrollToHowItWorks}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-medium text-slate-300 hover:text-white bg-[#0e1322] hover:bg-[#141b30] border border-white/10 hover:border-white/20 transition-all duration-200"
              >
                <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
                <span>See How It Works</span>
              </a>
            </div>

            {/* Three Short Benefits */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-400 mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Instant lead follow-ups</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Calls within seconds of form submission</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-400 mt-0.5">
                  <CalendarCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Automated scheduling</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Locks calendar slots & sends reminders</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="p-1.5 rounded-md bg-purple-500/10 text-purple-400 mt-0.5">
                  <BarChart2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Centralized tracking</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Complete transcripts and call logs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High-Fidelity Interactive CRM Product Mockup */}
          <div className="lg:col-span-5 relative">
            {/* Soft backdrop blur glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-75"></div>

            <div className="relative rounded-2xl bg-[#0c101c] border border-white/15 shadow-2xl overflow-hidden text-left">
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#090d18] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  <span className="text-xs text-slate-400 ml-2 font-mono">devdoes-crm / live-call-monitor</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>AI Agent Calling</span>
                </div>
              </div>

              {/* Main Mockup Body */}
              <div className="p-5 space-y-4">
                {/* Active Lead Call Tile */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-[#131a2e] to-[#0f1424] border border-blue-500/20 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white text-sm">Rajesh Kumar</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 font-medium">
                          New Website Lead
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 font-mono">+91 98450 ••••• (Real Estate Enquiry)</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono text-blue-400 font-semibold">01:42</span>
                      <p className="text-[10px] text-slate-400">Connected</p>
                    </div>
                  </div>

                  {/* Simulated Acoustic Waveform */}
                  <div className="flex items-center justify-between gap-1 h-8 px-3 py-1 bg-[#090d17] rounded-lg border border-white/5">
                    <Volume2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <div className="flex items-center gap-1 w-full justify-center">
                      {[12, 24, 18, 30, 14, 28, 20, 26, 15, 32, 22, 16, 28, 12, 20].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}px` }}
                          className="w-1 bg-gradient-to-t from-blue-500 to-indigo-400 rounded-full animate-pulse"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0">te-IN / EN</span>
                  </div>

                  {/* Live Dialogue Snapshot */}
                  <div className="text-xs space-y-1.5 p-2.5 rounded-lg bg-[#0a0e1a] border border-white/5 font-sans">
                    <div className="flex items-start gap-1.5 text-slate-300">
                      <span className="text-blue-400 font-semibold shrink-0">🤖 DevDoes AI:</span>
                      <span>"Namaste Rajesh garu! I noticed your enquiry for the Whitefield 3BHK project. Would you prefer a site visit this Saturday at 11:30 AM?"</span>
                    </div>
                    <div className="flex items-start gap-1.5 text-emerald-300">
                      <span className="text-emerald-400 font-semibold shrink-0">👤 Lead:</span>
                      <span>"Yes, Saturday 11:30 AM works well for me and my family."</span>
                    </div>
                  </div>
                </div>

                {/* Automation Steps Ribbon */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Automated Action Sequence
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-[#111728] border border-white/5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <div className="truncate">
                        <p className="font-medium text-white truncate">Site Visit Booked</p>
                        <p className="text-[10px] text-slate-400">Sat, 11:30 AM</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-lg bg-[#111728] border border-white/5">
                      <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <div className="truncate">
                        <p className="font-medium text-white truncate">WhatsApp Sent</p>
                        <p className="text-[10px] text-slate-400">Brochure &amp; Pin link</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dashboard telemetry bar */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Audit Trail: Recorded</span>
                  <span className="text-emerald-400 font-sans font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Cal Sync: Confirmed
                  </span>
                </div>
              </div>
            </div>

            {/* Disclaimer pill below mockup */}
            <p className="text-[11px] text-center text-slate-400 mt-3 font-normal">
              * Interactive visual representation of DevDoes calling CRM telemetry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
