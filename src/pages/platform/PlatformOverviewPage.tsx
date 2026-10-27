import React from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  PhoneCall, 
  MessageSquare, 
  Calendar, 
  BarChart3, 
  Users, 
  CheckCircle2, 
  Shield,
  Activity,
  Clock,
  ArrowRight
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface PlatformOverviewPageProps {
  onOpenDemo?: () => void;
}

export const PlatformOverviewPage: React.FC<PlatformOverviewPageProps> = ({ onOpenDemo }) => {
  const capabilities = [
    {
      title: 'Automated inbound and outbound calling',
      description: 'Engage customers instantly upon enquiry submission or respond to incoming calls 24/7 with zero waiting time.',
      icon: PhoneCall,
    },
    {
      title: 'AI-powered customer conversations',
      description: 'Human-like voice agents tailored to your business rules, handling complex questions and qualifying leads naturally.',
      icon: MessageSquare,
    },
    {
      title: 'Lead follow-ups and appointment booking',
      description: 'Automatically follow up on warm leads, qualify intent, and lock in confirmed appointments directly into your schedule.',
      icon: Calendar,
    },
    {
      title: 'Centralized call history and reporting',
      description: 'Complete visibility with full call recordings, verbatim transcripts, call durations, and status breakdowns in one place.',
      icon: BarChart3,
    },
    {
      title: 'Multi-project and team management',
      description: 'Isolate operations across client campaigns or departments with role-based permissions and dedicated agent workspaces.',
      icon: Users,
    },
  ];

  return (
    <PlatformLayout
      category="HOW IT WORKS"
      title="Platform Overview"
      headline="One Platform. Smarter Customer Conversations."
      description="DevDoes brings AI-powered calling, lead follow-ups, appointment scheduling, and call analytics into one unified platform. Manage customer conversations, automate repetitive calling operations, and monitor performance across your business from a centralized workspace."
      ctaText="Explore the Platform"
      onCtaClick={() => navigate('/platform/how-it-works')}
      onOpenDemo={onOpenDemo}
      nextPage={{ title: 'How AI Calling Works', href: '/platform/how-it-works' }}
    >
      {/* Hero Visual: Realistic DevDoes Platform Dashboard Mockup */}
      <div className="mb-20">
        <div className="rounded-2xl sm:rounded-3xl border border-zinc-800 bg-zinc-950 p-4 sm:p-6 lg:p-8 shadow-2xl text-white">
          {/* Mockup Topbar */}
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div className="flex items-center space-x-3">
              <div className="flex space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-zinc-800 inline-block" />
                <span className="w-3 h-3 rounded-full bg-zinc-800 inline-block" />
                <span className="w-3 h-3 rounded-full bg-zinc-800 inline-block" />
              </div>
              <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-3 py-1 rounded-md border border-zinc-800">
                app.devdoes.ai/workspace/overview
              </span>
            </div>
            <div className="flex items-center space-x-3 text-xs font-mono">
              <span className="flex items-center text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse" />
                Live Agent Active
              </span>
              <span className="text-zinc-500">|</span>
              <span className="text-zinc-400">Concurrency: 5 / 50</span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 my-6">
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800/80">
              <div className="text-xs text-zinc-400 font-mono mb-1">Today's Calls</div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">284</div>
              <div className="text-[11px] text-emerald-400 mt-1 font-mono">92% Answered</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800/80">
              <div className="text-xs text-zinc-400 font-mono mb-1">Appointments Booked</div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">41</div>
              <div className="text-[11px] text-zinc-400 mt-1 font-mono">Target conversion 14.4%</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800/80">
              <div className="text-xs text-zinc-400 font-mono mb-1">Avg Call Duration</div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">2m 18s</div>
              <div className="text-[11px] text-zinc-400 mt-1 font-mono">Natural qualification</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800/80">
              <div className="text-xs text-zinc-400 font-mono mb-1">Minutes Utilized</div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">653 / 1500</div>
              <div className="text-[11px] text-zinc-400 mt-1 font-mono">Growth Plan Active</div>
            </div>
          </div>

          {/* Dual Panel Activity & Live Appointments */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 7 cols: Real-time Call Activity */}
            <div className="lg:col-span-7 rounded-xl bg-zinc-900/90 border border-zinc-800 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-zinc-300" />
                  <h2 className="text-sm font-semibold tracking-wide text-zinc-200">Recent Customer Calls</h2>
                </div>
                <span className="text-xs font-mono text-zinc-400">Live feed</span>
              </div>
              <div className="space-y-2.5">
                {[
                  { phone: '+91 98765 *****', type: 'Outbound Enquiry', duration: '3m 12s', outcome: 'Appointment Booked', statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
                  { phone: '+91 98451 *****', type: 'Inbound Support', duration: '1m 45s', outcome: 'Query Answered', statusColor: 'text-zinc-300 bg-zinc-800 border-zinc-700' },
                  { phone: '+91 97120 *****', type: 'Outbound Form Lead', duration: '2m 30s', outcome: 'Callback Scheduled', statusColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
                  { phone: '+91 99234 *****', type: 'Outbound Verification', duration: '0m 45s', outcome: 'Voicemail / No Answer', statusColor: 'text-zinc-400 bg-zinc-800/60 border-zinc-700/60' },
                ].map((call, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-full bg-zinc-800 flex items-center justify-center">
                        <PhoneCall className="w-3.5 h-3.5 text-zinc-300" />
                      </div>
                      <div>
                        <div className="font-mono font-medium text-white">{call.phone}</div>
                        <div className="text-[11px] text-zinc-400">{call.type}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="font-mono text-zinc-400">{call.duration}</span>
                      <span className={`px-2 py-0.5 rounded-full border text-[11px] font-medium ${call.statusColor}`}>
                        {call.outcome}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 cols: Scheduled Appointments & AI Agent Status */}
            <div className="lg:col-span-5 rounded-xl bg-zinc-900/90 border border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-zinc-300" />
                    <h2 className="text-sm font-semibold tracking-wide text-zinc-200">Today's Scheduled Appointments</h2>
                  </div>
                  <span className="text-xs font-mono text-zinc-400">Synced</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { time: '11:30 AM', name: 'Dr. Mehta Consultation', source: 'Website Form' },
                    { time: '02:00 PM', name: 'Property Site Visit', source: 'Outbound Lead' },
                    { time: '04:15 PM', name: 'Product Demo Session', source: 'Inbound Calling' },
                  ].map((appt, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2.5">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        <div>
                          <div className="font-medium text-white">{appt.name}</div>
                          <div className="text-[11px] text-zinc-400">{appt.source}</div>
                        </div>
                      </div>
                      <span className="font-mono text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-200 border border-zinc-700">
                        {appt.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 p-3 rounded-lg bg-zinc-950/80 border border-zinc-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-zinc-400" />
                  <span className="text-xs text-zinc-300">Enterprise Voice Encryption Active</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">TLS 1.3</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Key Capabilities Section */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">Core Architecture</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Engineered for High-Velocity Customer Operations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center mb-5 group-hover:bg-zinc-950 transition-colors">
                  <Icon className="w-6 h-6 text-zinc-900 group-hover:text-white transition-colors" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono font-bold text-zinc-400">0{idx + 1}</span>
                  <h3 className="text-lg font-bold text-zinc-950">{cap.title}</h3>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            );
          })}

          {/* Unified Platform Summary Card */}
          <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">The DevDoes Advantage</div>
              <h3 className="text-lg font-bold text-white mb-2">Centralized Command Workspace</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Connect every inbound call, automated campaign, calendar booking, and reporting metric within a unified, high-reliability infrastructure.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-300">
              <span>99.9% Platform Uptime</span>
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Unified Workflow Overview Diagram */}
      <div className="mb-12 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">How Everything Connects</span>
          <h2 className="text-xl sm:text-2xl font-black text-zinc-950 mt-1">
            Complete Conversation Lifecycle in One Flow
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            See how AI calling, lead follow-ups, appointment scheduling, reporting, and project management work together seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 relative">
          {[
            { step: '01', title: 'Lead Capture', desc: 'Website forms, APIs, and inbound inquiries connect instantly.' },
            { step: '02', title: 'AI Voice Engagement', desc: 'Natural conversations qualify requirements and handle questions.' },
            { step: '03', title: 'Appointment Booking', desc: 'Eligible leads are converted into confirmed slots on your schedule.' },
            { step: '04', title: 'Automated Follow-Up', desc: 'WhatsApp confirmations and call notes dispatch automatically.' },
            { step: '05', title: 'Analytics & Reporting', desc: 'Complete transcripts, recordings, and ROI metrics in your portal.' },
          ].map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm relative">
              <div className="text-xs font-mono font-bold text-zinc-400 mb-2">{item.step}</div>
              <div className="text-sm font-bold text-zinc-950 mb-1">{item.title}</div>
              <div className="text-xs text-zinc-600 leading-relaxed">{item.desc}</div>
              {idx < 4 && (
                <div className="hidden lg:flex items-center justify-center absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-zinc-950 text-white shadow-md border-2 border-white pointer-events-none">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </PlatformLayout>
  );
};
