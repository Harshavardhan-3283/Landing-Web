import React from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  FileText, 
  PhoneOutgoing, 
  Bot, 
  CalendarCheck, 
  FileCheck2, 
  Volume2, 
  CheckCircle2 
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface HowAiCallingWorksPageProps {
  onOpenDemo?: () => void;
}

export const HowAiCallingWorksPage: React.FC<HowAiCallingWorksPageProps> = ({ onOpenDemo }) => {
  const steps = [
    {
      step: '01',
      title: 'Capture the Lead',
      description: 'Receive enquiries through your website form or supported integration.',
      icon: FileText,
      detail: 'Webhook & Form API triggers instantaneously upon submission.',
    },
    {
      step: '02',
      title: 'Trigger the Call',
      description: 'Initiate an automated call or start one manually from the platform.',
      icon: PhoneOutgoing,
      detail: 'Configurable delay (instant <10s or scheduled window).',
    },
    {
      step: '03',
      title: 'Engage with AI',
      description: 'The voice agent speaks naturally and responds using your configured business instructions.',
      icon: Bot,
      detail: 'Sub-second voice latency with business knowledge base.',
    },
    {
      step: '04',
      title: 'Complete the Task',
      description: 'Handle enquiries, qualify leads, or schedule appointments where appropriate.',
      icon: CalendarCheck,
      detail: 'Direct calendar locking and criteria validation.',
    },
    {
      step: '05',
      title: 'Track the Outcome',
      description: 'Review call status, recordings where available, transcripts, and reports.',
      icon: FileCheck2,
      detail: 'Instant logging to centralized CRM and Excel reports.',
    },
  ];

  return (
    <PlatformLayout
      category="HOW IT WORKS"
      title="How AI Calling Works"
      headline="From First Enquiry to Meaningful Conversation"
      description="DevDoes connects your lead capture process with intelligent voice automation. When a customer submits an enquiry or a team initiates a call, the AI agent can contact the customer, understand their needs, provide configured information, and record the outcome."
      ctaText="See How It Works"
      onCtaClick={() => navigate('/platform/inbound-outbound')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'Platform Overview', href: '/platform/overview' }}
      nextPage={{ title: 'Inbound & Outbound Calling', href: '/platform/inbound-outbound' }}
    >
      {/* 5-Step Workflow: Horizontal on Desktop, Vertical Timeline on Mobile */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">Architectural Flow</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            The Five-Step AI Calling Pipeline
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Every step is automated, traceable, and governed by your business policies.
          </p>
        </div>

        {/* Desktop Horizontal Stepper */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative">
          {/* Background Connecting Line */}
          <div className="absolute top-10 left-12 right-12 h-0.5 bg-zinc-200 -z-0" />

          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-white border-2 border-zinc-900 flex items-center justify-center shadow-md mb-5 group hover:bg-zinc-950 transition-colors">
                  <Icon className="w-8 h-8 text-zinc-950 group-hover:text-white transition-colors" />
                </div>
                <span className="text-xs font-mono font-bold text-zinc-400 mb-1">Step {st.step}</span>
                <h3 className="text-base font-bold text-zinc-950 mb-2">{st.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed px-2">
                  {st.description}
                </p>
                <div className="mt-4 px-2.5 py-1 rounded bg-zinc-100 text-[11px] font-mono text-zinc-700 border border-zinc-200">
                  {st.detail}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-6 relative border-l-2 border-zinc-200 ml-4 pl-6">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div key={idx} className="relative">
                {/* Marker Node */}
                <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-mono font-bold border-2 border-white shadow">
                  {st.step}
                </div>
                <div className="p-5 rounded-2xl border border-zinc-200 bg-white shadow-sm">
                  <div className="flex items-center space-x-2.5 mb-2">
                    <Icon className="w-5 h-5 text-zinc-900" />
                    <h3 className="text-base font-bold text-zinc-950">{st.title}</h3>
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                    {st.description}
                  </p>
                  <div className="text-xs font-mono text-zinc-700 bg-zinc-100 p-2 rounded border border-zinc-200">
                    {st.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Supporting Visual: AI Calling Workflow & Example Call Outcome */}
      <div className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Visual AI Calling Dialogue Simulation */}
        <div className="lg:col-span-7 rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-zinc-200">Live Voice Agent Call Simulation</span>
              </div>
              <span className="text-xs font-mono text-zinc-400">Duration: 01:42</span>
            </div>

            {/* Conversation Bubbles */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono text-zinc-400">AI Voice Agent (DevDoes)</span>
                  <Volume2 className="w-3.5 h-3.5 text-zinc-400" />
                </div>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  "Hello Rajesh! This is Sarah from DevDoes calling regarding your enquiry about our 2-bedroom executive residences in Bangalore. Do you have a quick moment?"
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 ml-6">
                <div className="text-xs font-mono text-zinc-400 mb-1.5">Customer (Rajesh)</div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  "Yes, I do. Are there units available on higher floors with east-facing balconies?"
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono text-zinc-400">AI Voice Agent (DevDoes)</span>
                  <Volume2 className="w-3.5 h-3.5 text-zinc-400" />
                </div>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  "Yes! We currently have two east-facing units available on floors 14 and 18. I can lock in a 20-minute site walk-through with our relationship manager tomorrow at 3:00 PM or Thursday at 11:00 AM. Which suits you better?"
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 ml-6">
                <div className="text-xs font-mono text-zinc-400 mb-1.5">Customer (Rajesh)</div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  "Tomorrow at 3:00 PM works great. Please confirm it."
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              Slot Locked: Wed 3:00 PM
            </span>
            <span>Natural Audio Latency: 480ms</span>
          </div>
        </div>

        {/* Right Column: Example Call Outcome Record */}
        <div className="lg:col-span-5 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-200 text-zinc-800 text-xs font-mono font-semibold mb-4">
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Step 5 Output Preview</span>
            </div>

            <h3 className="text-xl font-bold text-zinc-950 mb-2">Automated Call Outcome Record</h3>
            <p className="text-xs text-zinc-600 mb-6">
              Instantly populated in your dashboard with structured qualification data and verified booking parameters.
            </p>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm space-y-3.5 text-xs">
              <div className="flex justify-between pb-2 border-b border-zinc-100">
                <span className="text-zinc-500 font-mono">Lead Name:</span>
                <span className="font-semibold text-zinc-950">Rajesh Verma</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-100">
                <span className="text-zinc-500 font-mono">Phone Number:</span>
                <span className="font-mono text-zinc-950">+91 98451 22***</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-100">
                <span className="text-zinc-500 font-mono">Campaign / Project:</span>
                <span className="font-medium text-zinc-950">Bangalore Heights Luxury</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-100">
                <span className="text-zinc-500 font-mono">Call Disposition:</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium font-mono text-[11px]">
                  Appointment Booked
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-100">
                <span className="text-zinc-500 font-mono">Scheduled Slot:</span>
                <span className="font-medium text-zinc-950">Tomorrow, 3:00 PM IST</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-100">
                <span className="text-zinc-500 font-mono">Lead Intent:</span>
                <span className="font-medium text-zinc-950">High (Specific Floor & East-Facing)</span>
              </div>
              <div>
                <span className="text-zinc-500 font-mono block mb-1">Recording & Transcript:</span>
                <div className="flex items-center justify-between p-2 rounded bg-zinc-50 border border-zinc-200">
                  <span className="font-mono text-[11px] text-zinc-600">rec_call_948201.mp3 (1m 42s)</span>
                  <span className="text-[11px] font-semibold text-zinc-900">Available</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-200 text-xs text-zinc-500 leading-relaxed">
            Records are automatically updated in real-time and exportable directly to Excel or via webhook.
          </div>
        </div>
      </div>
    </PlatformLayout>
  );
};
