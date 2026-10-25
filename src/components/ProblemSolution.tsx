import React from 'react';
import {
  Phone,
  UserCheck,
  Calendar,
  MessageSquare,
} from 'lucide-react';

interface ProblemSolutionProps {
  onOpenDemo?: () => void;
}

export const ProblemSolution: React.FC<ProblemSolutionProps> = () => {
  return (
    <section
      id="problem-solution"
      className="py-14 sm:py-18 lg:py-20 bg-black text-white relative border-t border-white/10 select-none overflow-hidden"
    >
      {/* Subtle dark dot grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10 flex flex-col justify-center">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-zinc-600 font-mono text-xs">—</span>
            <span className="text-[11px] font-mono font-bold tracking-widest text-zinc-400 uppercase">
              How It Works
            </span>
            <span className="text-zinc-600 font-mono text-xs">—</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-[1.2]">
            Every Missed Follow-Up Is a Missed Opportunity.
          </h2>

          <div className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight pt-1">
            <span className="text-white">Meet Your </span>
            <span className="text-[#3b82f6]">AI-Powered </span>
            <span className="text-[#06b6d4]">Calling Assistant.</span>
          </div>
        </div>

        {/* Central AI Hub Diagram Canvas */}
        <div className="mt-10 sm:mt-12 relative">
          {/* Connecting circuit lines SVG overlay with dashed threads */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
          >
            {/* Step 01 (top-left) to Hub */}
            <path
              d="M 320 110 C 400 110, 440 250, 480 250"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="opacity-60"
            />
            {/* Step 02 (bottom-left) to Hub */}
            <path
              d="M 320 390 C 400 390, 440 250, 480 250"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="opacity-60"
            />
            {/* Hub to Step 03 (top-right) */}
            <path
              d="M 520 250 C 560 250, 600 110, 680 110"
              fill="none"
              stroke="#6366f1"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="opacity-60"
            />
            {/* Hub to Step 04 (bottom-right) */}
            <path
              d="M 520 250 C 560 250, 600 390, 680 390"
              fill="none"
              stroke="#14b8a6"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="opacity-60"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center relative z-10 py-2 sm:py-4">
            {/* Left Column: Step 01 & Step 02 White Cards */}
            <div className="lg:col-span-4 flex flex-col items-start space-y-6 sm:space-y-8 w-full max-w-md lg:max-w-[380px] xl:max-w-[400px]">
              {/* Card 1: 01. Incoming Lead */}
              <div className="relative p-4 sm:p-5 rounded-2xl border border-zinc-200/90 text-left bg-white shadow-2xl shadow-black/40 w-full transition-all duration-300 hover:shadow-blue-500/10 hover:border-blue-300 group">
                {/* Right anchor dot (desktop) */}
                <div className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#3b82f6] ring-4 ring-black z-20" />

                <div className="flex items-start gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold shrink-0 shadow-2xs">
                    <Phone className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 block">
                      STEP 01
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-black leading-tight">
                      01. Incoming Lead
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-normal">
                  Triggers an autonomous AI voice call to the lead in under 60 seconds, answering questions from your business knowledge base.
                </p>
              </div>

              {/* Card 2: 02. Lead Intent Qualification */}
              <div className="relative p-4 sm:p-5 rounded-2xl border border-zinc-200/90 text-left bg-white shadow-2xl shadow-black/40 w-full transition-all duration-300 hover:shadow-emerald-500/10 hover:border-emerald-300 group">
                {/* Right anchor dot (desktop) */}
                <div className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#10b981] ring-4 ring-black z-20" />

                <div className="flex items-start gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-bold shrink-0 shadow-2xs">
                    <UserCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 block">
                      STEP 02
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-black leading-tight">
                      02. Lead Intent Qualification
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-normal">
                  AI conversationally screens intent, budget, timeline, and requirements, tagging outcomes with structured precision.
                </p>
              </div>
            </div>

            {/* Center Node: Round AI Hub */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center py-6 text-center">
              <div className="relative group flex flex-col items-center">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-2 border-zinc-200/90 shadow-2xl shadow-blue-500/20 flex flex-col items-center justify-center p-3 transition-transform duration-300 group-hover:scale-105">
                  {/* 6 Centered Waveform Bars */}
                  <div className="flex items-center justify-center gap-1 sm:gap-1.5 h-7 sm:h-8 w-full mb-1.5">
                    <span
                      className="w-1.5 rounded-full bg-zinc-950 animate-waveform-1"
                      style={{ height: '30%' }}
                    />
                    <span
                      className="w-1.5 rounded-full bg-zinc-950 animate-waveform-2"
                      style={{ height: '75%' }}
                    />
                    <span
                      className="w-1.5 rounded-full bg-zinc-950 animate-waveform-3"
                      style={{ height: '40%' }}
                    />
                    <span
                      className="w-1.5 rounded-full bg-zinc-950 animate-waveform-4"
                      style={{ height: '100%' }}
                    />
                    <span
                      className="w-1.5 rounded-full bg-zinc-950 animate-waveform-5"
                      style={{ height: '65%' }}
                    />
                    <span
                      className="w-1.5 rounded-full bg-zinc-950 animate-waveform-6"
                      style={{ height: '30%' }}
                    />
                  </div>

                  <span className="text-[9px] sm:text-[10px] font-black tracking-wider uppercase font-mono text-zinc-950 leading-tight block">
                    DEVDOES AI
                  </span>
                  <span className="text-[8px] text-zinc-500 font-mono block mt-0.5 font-medium leading-tight">
                    Voice Engine
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Step 03 & Step 04 White Cards */}
            <div className="lg:col-span-4 flex flex-col items-end space-y-6 sm:space-y-8 w-full max-w-md lg:max-w-[380px] xl:max-w-[400px] lg:ml-auto">
              {/* Card 3: 03. Appointment Scheduling */}
              <div className="relative p-4 sm:p-5 rounded-2xl border border-zinc-200/90 text-left bg-white shadow-2xl shadow-black/40 w-full transition-all duration-300 hover:shadow-indigo-500/10 hover:border-indigo-300 group">
                {/* Left anchor dot (desktop) */}
                <div className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#6366f1] ring-4 ring-black z-20" />

                <div className="flex items-start gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold shrink-0 shadow-2xs">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 block">
                      STEP 03
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-black leading-tight">
                      03. Appointment Scheduling
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-normal">
                  AI negotiates convenient times, checks real-time calendar availability, and locks in appointment or callback slots.
                </p>
              </div>

              {/* Card 4: 04. WhatsApp Follow-Up */}
              <div className="relative p-4 sm:p-5 rounded-2xl border border-zinc-200/90 text-left bg-white shadow-2xl shadow-black/40 w-full transition-all duration-300 hover:shadow-teal-500/10 hover:border-teal-300 group">
                {/* Left anchor dot (desktop) */}
                <div className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#14b8a6] ring-4 ring-black z-20" />

                <div className="flex items-start gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center font-bold shrink-0 shadow-2xs">
                    <MessageSquare className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-600 block">
                      STEP 04
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-black leading-tight">
                      04. WhatsApp Follow-Up
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-normal">
                  Sends instant WhatsApp brochures, site visit pin links, and stores 100% audio recordings and spoken transcripts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
