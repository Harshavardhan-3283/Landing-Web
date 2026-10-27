import React, { useState } from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  UserCheck, 
  PhoneForwarded, 
  Filter, 
  CalendarCheck, 
  TrendingUp, 
  Building2, 
  Stethoscope, 
  GraduationCap, 
  Briefcase, 
  Wrench 
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface LeadToAppointmentPageProps {
  onOpenDemo?: () => void;
}

export const LeadToAppointmentPage: React.FC<LeadToAppointmentPageProps> = ({ onOpenDemo }) => {
  const [activeStage, setActiveStage] = useState<number>(3); // Default highlighting Appointment Scheduling stage

  const stages = [
    {
      id: 1,
      title: '1. Lead Captured',
      subtitle: 'Form Submission',
      desc: 'A customer submits an enquiry through an integrated form.',
      leadStatus: 'New Lead Created',
      badge: 'Capture',
      icon: UserCheck,
    },
    {
      id: 2,
      title: '2. Instant Follow-Up',
      subtitle: 'Instant Outreach',
      desc: 'The configured workflow triggers an AI call.',
      leadStatus: 'Dialing Customer...',
      badge: 'Speed-to-lead',
      icon: PhoneForwarded,
    },
    {
      id: 3,
      title: '3. Lead Qualification',
      subtitle: 'Voice Discovery',
      desc: "The AI agent collects relevant details and identifies the customer's requirements.",
      leadStatus: 'Intent: Qualified (Budget Verified)',
      badge: 'Discovery',
      icon: Filter,
    },
    {
      id: 4,
      title: '4. Appointment Scheduling',
      subtitle: 'Calendar Conversion',
      desc: 'Eligible enquiries can be converted into appointments or scheduled callbacks.',
      leadStatus: 'Slot Reserved: Friday 4:00 PM',
      badge: 'Conversion',
      icon: CalendarCheck,
    },
    {
      id: 5,
      title: '5. Outcome Tracking',
      subtitle: 'Portal Analytics',
      desc: 'The business reviews the lead status and call outcome in its portal.',
      leadStatus: 'Status: Won / Booked',
      badge: 'Telemetry',
      icon: TrendingUp,
    },
  ];

  const idealIndustries = [
    { title: 'Sales Teams', desc: 'Accelerate outbound qualification and pipeline velocity.', icon: Briefcase },
    { title: 'Real Estate', desc: 'Qualify buyers, inspect budget range, and book site visits.', icon: Building2 },
    { title: 'Clinics & Healthcare', desc: 'Assist patient consultation bookings and specialist slots.', icon: Stethoscope },
    { title: 'Education & EdTech', desc: 'Counsel candidates and schedule admissions interviews.', icon: GraduationCap },
    { title: 'Service Businesses', desc: 'Quote estimates and schedule on-site service appointments.', icon: Wrench },
    { title: 'Appointment Operations', desc: 'Any operation driven by high-intent booked calendar slots.', icon: CalendarCheck },
  ];

  return (
    <PlatformLayout
      category="HOW IT WORKS"
      title="Lead-to-Appointment Workflow"
      headline="Turn Customer Enquiries into Action"
      description="Reduce the gap between an enquiry and a meaningful follow-up. DevDoes can connect lead capture, AI calling, qualification, and appointment scheduling in a single workflow."
      ctaText="Automate Your Lead Workflow"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'Inbound & Outbound Calling', href: '/platform/inbound-outbound' }}
      nextPage={{ title: 'AI Agent Training', href: '/platform/ai-agent-training' }}
    >
      {/* Prominent Lead-to-Appointment Workflow Pipeline */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">Continuous Conversion Funnel</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            The 5 Connected Stages of Conversion
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Click any stage to see how a live lead record progresses automatically from enquiry to confirmed appointment.
          </p>
        </div>

        {/* Interactive 5 Stage Navigator */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-10">
          {stages.map((st, idx) => {
            const Icon = st.icon;
            const isSelected = activeStage === st.id;
            return (
              <button
                key={idx}
                onClick={() => setActiveStage(st.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-zinc-950 text-white border-zinc-950 shadow-md ring-2 ring-zinc-950/20'
                    : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSelected ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-zinc-900'}`} />
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${isSelected ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'}`}>
                    {st.badge}
                  </span>
                </div>
                <div className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-zinc-950'} mb-1`}>
                  {st.title}
                </div>
                <div className={`text-[11px] leading-relaxed ${isSelected ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  {st.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Sample Lead Record Card Progressing Through Selected Stage */}
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 text-white p-6 sm:p-8 shadow-xl">
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-1">
                Active Lead Lifecycle Tracker
              </span>
              <h3 className="text-xl font-bold text-white">
                Lead ID: #LD-894201 — "Amitabh Sen"
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300">
                Source: Website Consultation Form
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                Active State
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
            {/* Left 7 cols: Stage Details */}
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-wide">
                Stage Execution Details
              </div>
              <div className="text-lg font-semibold text-white">
                {stages[activeStage - 1].desc}
              </div>
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 font-mono text-xs space-y-2">
                <div className="text-zinc-400">Telemetry Log:</div>
                <div className="text-zinc-200">
                  {activeStage === 1 && '>> 14:02:10 GMT+5:30 — Form payload received: Name: Amitabh Sen, City: Mumbai, Service: Cloud Advisory'}
                  {activeStage === 2 && '>> 14:02:18 GMT+5:30 — Outbound call initiated to customer line. Ringing... Call Answered in 4.2s.'}
                  {activeStage === 3 && '>> 14:03:05 GMT+5:30 — AI Agent qualified requirement: Timeline: Q4 2026, Decision Maker: Yes, Budget: Enterprise Tier.'}
                  {activeStage === 4 && '>> 14:04:12 GMT+5:30 — Appointment slot offered & confirmed: Friday at 4:00 PM IST with Senior Specialist.'}
                  {activeStage === 5 && '>> 14:04:30 GMT+5:30 — Outcome recorded: Appointment Booked. Call recording archived (2m 12s). WhatsApp confirmation sent.'}
                </div>
              </div>
            </div>

            {/* Right 5 cols: Live Snapshot of Lead Properties */}
            <div className="lg:col-span-5 rounded-2xl bg-zinc-900 border border-zinc-800 p-5 space-y-3 font-mono text-xs">
              <div className="text-zinc-400 uppercase tracking-wider text-[11px] mb-2">Live Lead Profile</div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Contact:</span>
                <span className="text-white">+91 98201 44***</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Current Status:</span>
                <span className="text-emerald-400 font-semibold">{stages[activeStage - 1].leadStatus}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Assigned Team:</span>
                <span className="text-white">Enterprise Advisory</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Conversion Readiness:</span>
                <span className="text-white">96% High Match</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Stage {activeStage} of 5 Active</span>
            <div className="flex items-center gap-2">
              <button
                disabled={activeStage === 1}
                onClick={() => setActiveStage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 rounded bg-zinc-900 border border-zinc-800 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer"
              >
                Previous Stage
              </button>
              <button
                disabled={activeStage === 5}
                onClick={() => setActiveStage((p) => Math.min(5, p + 1))}
                className="px-3 py-1 rounded bg-zinc-100 text-zinc-950 font-semibold disabled:opacity-30 hover:bg-white cursor-pointer"
              >
                Next Stage →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Ideal For Section */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Tailored Solutions</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Ideal For
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Sales teams, real estate, clinics, education, service businesses, and appointment-driven operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {idealIndustries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 transition-all">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zinc-900" />
                </div>
                <h3 className="text-lg font-bold text-zinc-950 mb-1">{ind.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{ind.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </PlatformLayout>
  );
};
