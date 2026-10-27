import React from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  PhoneCall, 
  FileSpreadsheet, 
  CheckCircle2, 
  RotateCcw, 
  CalendarCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface AppointmentSchedulingPageProps {
  onOpenDemo?: () => void;
}

export const AppointmentSchedulingPage: React.FC<AppointmentSchedulingPageProps> = ({ onOpenDemo }) => {
  const keyFeatures = [
    {
      title: 'Capture appointment requests during AI calls',
      description: 'The voice agent naturally detects when a prospect is ready to meet, checks availability, and requests the customer to choose a slot.',
      icon: PhoneCall,
    },
    {
      title: 'Record appointment details and customer information',
      description: 'Customer name, phone number, enquiry notes, preferred service, and verified booking window are logged cleanly.',
      icon: CalendarCheck,
    },
    {
      title: 'Track booked appointments and scheduled callbacks',
      description: 'Maintain distinct visibility between definitive confirmed meetings and customer-requested follow-up callbacks.',
      icon: Clock,
    },
    {
      title: 'Review appointment history and outcomes',
      description: 'Inspect which meetings were held, rescheduled, or followed up on with linked call recordings and timestamps.',
      icon: RotateCcw,
    },
    {
      title: 'Export appointment records for reporting and operations',
      description: 'Download formatted Excel reports or send structured webhook alerts straight to your team on duty.',
      icon: FileSpreadsheet,
    },
  ];

  const appointments = [
    {
      id: 'APT-1042',
      customer: 'Dr. Ramesh Kulkarni',
      phone: '+91 98450 11***',
      service: 'Senior Dental Consultation',
      date: 'Oct 28, 2026',
      time: '10:30 AM',
      type: 'booked',
      typeLabel: 'Confirmed Appointment',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      callRef: 'Call #49102 (Answered, Booked)',
    },
    {
      id: 'APT-1043',
      customer: 'Sunita Sharma',
      phone: '+91 97120 45***',
      service: 'Property Site Visit (Phase 2)',
      date: 'Oct 28, 2026',
      time: '02:15 PM',
      type: 'callback',
      typeLabel: 'Scheduled Callback',
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      callRef: 'Call #49108 (Requested After 2 PM)',
    },
    {
      id: 'APT-1044',
      customer: 'Vikramaditya Rao',
      phone: '+91 99801 88***',
      service: 'Executive Advisory Session',
      date: 'Oct 27, 2026',
      time: '04:00 PM',
      type: 'completed',
      typeLabel: 'Completed Appointment',
      badgeColor: 'bg-zinc-800 text-zinc-300 border-zinc-700',
      callRef: 'Call #49080 (Meeting Held)',
    },
    {
      id: 'APT-1045',
      customer: 'Pooja Iyer',
      phone: '+91 98231 66***',
      service: 'Diagnostic Evaluation',
      date: 'Oct 29, 2026',
      time: '11:00 AM',
      type: 'booked',
      typeLabel: 'Confirmed Appointment',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      callRef: 'Call #49115 (AI Outbound)',
    },
  ];

  return (
    <PlatformLayout
      category="FEATURES"
      title="Appointment Scheduling"
      headline="Turn Conversations into Scheduled Appointments"
      description="Help customers move from an initial conversation to a scheduled appointment. DevDoes records appointment outcomes from supported calling workflows and provides a centralized view of upcoming and completed bookings."
      ctaText="Simplify Appointment Management"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'AI Agent Training', href: '/platform/ai-agent-training' }}
      nextPage={{ title: 'Call History & Recordings', href: '/platform/call-history-recordings' }}
    >
      {/* Hero Visual: Calendar Interface & Appointment List Mockup */}
      <div className="mb-20">
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 text-white shadow-2xl">
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <CalendarIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">DevDoes Centralized Appointment Desk</h3>
                <span className="text-xs font-mono text-zinc-400">Live operational calendar and booking queue</span>
              </div>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              Live Queue Active
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
            {/* Left 4 cols: Mini Calendar View */}
            <div className="lg:col-span-4 rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-white">October 2026</span>
                <div className="flex items-center space-x-1">
                  <button className="p-1 rounded hover:bg-zinc-800 text-zinc-400">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="p-1 rounded hover:bg-zinc-800 text-zinc-400">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Day grid */}
              <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-zinc-400 mb-2">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
                {[...Array(31)].map((_, i) => {
                  const day = i + 1;
                  const isToday = day === 26;
                  const hasAppt = day === 27 || day === 28 || day === 29;
                  return (
                    <div
                      key={day}
                      className={`h-8 rounded flex items-center justify-center text-xs relative ${
                        isToday
                          ? 'bg-white text-zinc-950 font-bold'
                          : hasAppt
                          ? 'bg-zinc-800 text-zinc-100 font-medium border border-zinc-700'
                          : 'text-zinc-500 hover:bg-zinc-800/40'
                      }`}
                    >
                      {day}
                      {hasAppt && !isToday && (
                        <span className="absolute bottom-1 w-1 h-1 rounded-full bg-emerald-400" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-800 space-y-2 text-[11px] font-mono text-zinc-400">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Booked Appointments
                  </span>
                  <span className="text-white font-bold">24 this week</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    Scheduled Callbacks
                  </span>
                  <span className="text-white font-bold">11 this week</span>
                </div>
              </div>
            </div>

            {/* Right 8 cols: Appointment List & Sample Detail Card */}
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-1">
                <span>RECORDED APPOINTMENT SLOTS</span>
                <span>Export format: Excel / CSV</span>
              </div>

              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-zinc-400">{apt.id}</span>
                      <span className="font-bold text-white text-sm">{apt.customer}</span>
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-mono ${apt.badgeColor}`}>
                        {apt.typeLabel}
                      </span>
                    </div>
                    <div className="text-zinc-400">
                      {apt.service} • <span className="font-mono text-zinc-300">{apt.phone}</span>
                    </div>
                    <div className="text-[11px] text-zinc-500 font-mono">
                      Origin: {apt.callRef}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-zinc-800 shrink-0">
                    <span className="font-mono font-bold text-white text-sm">{apt.time}</span>
                    <span className="font-mono text-zinc-400 text-xs">{apt.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Workflow: AI Call Conversation to Booked Record */}
      <div className="mb-20 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10">
        <div className="max-w-xl mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold">Automated Flow</span>
          <h2 className="text-2xl font-black text-zinc-950 mt-1">
            How a Conversation Becomes a Confirmed Booking
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            No endless email chains or phone tag. DevDoes handles date offering, agreement, and logging directly on the call.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: '01', title: 'Intent Recognition', desc: 'AI recognizes lead is qualified and asks: "Would you like to schedule an in-person or virtual consultation?"' },
            { step: '02', title: 'Availability Matching', desc: 'Voice agent presents 2 optimal time slots based on your business operational hours.' },
            { step: '03', title: 'Verbal Agreement', desc: 'Customer selects a slot ("Thursday at 11 AM"). AI confirms details and spells back key contact info.' },
            { step: '04', title: 'Record Created', desc: 'Meeting record is logged with customer name, contact, timestamp, and linked audio conversation.' },
          ].map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm">
              <div className="text-xs font-mono font-bold text-zinc-400 mb-2">Step {item.step}</div>
              <h4 className="font-bold text-zinc-950 text-sm mb-1">{item.title}</h4>
              <p className="text-xs text-zinc-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5 Key Features Grid */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Feature Breakdown</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Key Appointment Features
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {keyFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 transition-all">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zinc-900" />
                </div>
                <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Feature 0{idx + 1}</div>
                <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{feat.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{feat.description}</p>
              </div>
            );
          })}

          {/* Business Value Highlight Card */}
          <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">Business Value</div>
              <h3 className="text-base font-bold text-white mb-2">Eliminate Manual Coordination</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Reduce manual coordination and keep customer scheduling activity organized. Every appointment has an auditable call trail.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-300">
              <span>Organized Queue</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    </PlatformLayout>
  );
};
