import React, { useState } from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  MessageSquare, 
  CheckCheck, 
  Send, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  ShieldAlert 
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface WhatsAppFollowUpsPageProps {
  onOpenDemo?: () => void;
}

export const WhatsAppFollowUpsPage: React.FC<WhatsAppFollowUpsPageProps> = ({ onOpenDemo }) => {
  const [activeTab, setActiveTab] = useState<'confirmation' | 'followup' | 'reminder'>('confirmation');

  const potentialUseCases = [
    {
      title: 'Follow up on enquiries',
      description: 'Send relevant brochures, pricing sheets, or direct booking links to warm prospects immediately after an outbound call.',
      icon: Send,
    },
    {
      title: 'Send appointment confirmations and reminders',
      description: 'Reinforce calendar bookings with detailed location maps, consultation agendas, and timing reminders.',
      icon: Calendar,
    },
    {
      title: 'Share business-approved information after a conversation',
      description: 'Deliver verified product specifications, registration requirements, or doctor profiles directly to the customer’s phone.',
      icon: FileText,
    },
    {
      title: 'Send follow-ups based on eligible call outcomes',
      description: 'Trigger targeted message flows only for specific outcomes like "Appointment Booked" or "Requested Info via WhatsApp".',
      icon: CheckCheck,
    },
    {
      title: 'Track messaging activity alongside calling records',
      description: 'Audit delivery receipts, sent timestamps, and failure notifications in the same unified contact log.',
      icon: MessageSquare,
    },
  ];

  return (
    <PlatformLayout
      category="INTEGRATIONS & MANAGEMENT"
      title="WhatsApp Follow-Ups"
      headline="Extend Customer Conversations Beyond the Call"
      description="Complement AI voice calling with WhatsApp follow-up messages. Use configured messaging workflows to share relevant information and continue customer communication after a call."
      ctaText="Explore WhatsApp Automation"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'Website Form Integration', href: '/platform/website-form-integration' }}
      nextPage={{ title: 'Projects & Team Management', href: '/platform/projects-team-management' }}
    >
      {/* Hero Visual: Calling-to-WhatsApp Follow-Up Visual & Interactive Message Bubbles */}
      <div className="mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 6 cols: Illustrative WhatsApp Chat Experience */}
          <div className="lg:col-span-6 rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 text-white shadow-2xl flex flex-col justify-between">
            <div>
              {/* WhatsApp App Header Mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-800 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <span>DevDoes Official Business</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </h3>
                    <span className="text-[11px] font-mono text-zinc-400">Meta Verified Business Template</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800 text-[11px] font-mono">
                  <button
                    onClick={() => setActiveTab('confirmation')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${activeTab === 'confirmation' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400'}`}
                  >
                    Booking
                  </button>
                  <button
                    onClick={() => setActiveTab('followup')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${activeTab === 'followup' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400'}`}
                  >
                    Follow-Up
                  </button>
                  <button
                    onClick={() => setActiveTab('reminder')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${activeTab === 'reminder' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400'}`}
                  >
                    Reminder
                  </button>
                </div>
              </div>

              {/* Chat Message Bubble Container */}
              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 font-sans space-y-3">
                <div className="text-[11px] font-mono text-center text-zinc-500 py-1">
                  Triggered after AI Voice Call #9842 (Duration 2m 14s)
                </div>

                {activeTab === 'confirmation' && (
                  <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 text-xs text-zinc-200 space-y-2">
                    <div className="font-bold text-emerald-300">Appointment Confirmed ✅</div>
                    <p>
                      Hello <strong>Kavita</strong>, thank you for speaking with our DevDoes advisor today. Your site visit for <strong>Sobha Dream Acres (Bangalore)</strong> is scheduled for:
                    </p>
                    <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800 font-mono text-[11px] space-y-1">
                      <div>📅 <strong>Date:</strong> Thursday, 29th October</div>
                      <div>⏰ <strong>Time:</strong> 11:30 AM IST</div>
                      <div>📍 <strong>Location:</strong> Experience Center, Gate 2</div>
                    </div>
                    <p className="text-[11px] text-zinc-400">
                      Reply RESCHEDULE if you need to adjust your time slot.
                    </p>
                    <div className="flex justify-end items-center gap-1 text-[10px] text-zinc-400 font-mono pt-1">
                      <span>16:44</span>
                      <CheckCheck className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                  </div>
                )}

                {activeTab === 'followup' && (
                  <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 space-y-2">
                    <div className="font-bold text-white">Consultation Follow-Up 📄</div>
                    <p>
                      Hi <strong>Rohan</strong>, as discussed on our call, here is the official prospectus and pricing breakdown for our AI Calling Growth Tier.
                    </p>
                    <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs font-mono">
                      <span className="text-zinc-300">DevDoes_Enterprise_Pricing.pdf</span>
                      <span className="text-emerald-400 font-semibold underline">Download (1.4MB)</span>
                    </div>
                    <div className="flex justify-end items-center gap-1 text-[10px] text-zinc-400 font-mono pt-1">
                      <span>14:12</span>
                      <CheckCheck className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                  </div>
                )}

                {activeTab === 'reminder' && (
                  <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 space-y-2">
                    <div className="font-bold text-white">Upcoming Appointment Reminder ⏰</div>
                    <p>
                      Hi <strong>Amit</strong>, just a friendly reminder of your specialist consultation with Dr. Mehta tomorrow at <strong>10:00 AM IST</strong>.
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Please arrive 10 minutes early to complete initial vitals.
                    </p>
                    <div className="flex justify-end items-center gap-1 text-[10px] text-zinc-400 font-mono pt-1">
                      <span>09:00</span>
                      <CheckCheck className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
              <span>Delivery Protocol: WhatsApp Cloud API</span>
              <span className="text-emerald-400 font-semibold">Real-Time Dispatch</span>
            </div>
          </div>

          {/* Right 6 cols: Sample Messaging Activity Panel (Sent, Delivered, Failed) */}
          <div className="lg:col-span-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-6">
                <div>
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">Live Delivery Logs</span>
                  <h3 className="text-lg font-bold text-zinc-950">Messaging Activity Panel</h3>
                </div>
                <span className="text-xs font-mono text-zinc-500">Auto-Refreshed</span>
              </div>

              {/* Sample Activity Rows */}
              <div className="space-y-3 font-mono text-xs">
                {[
                  { recipient: '+91 98451 98***', template: 'appointment_confirmation_v1', status: 'Delivered', statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-200', time: '16:44:12' },
                  { recipient: '+91 97110 32***', template: 'clinic_pricing_brochure', status: 'Sent', statusColor: 'bg-blue-100 text-blue-800 border-blue-200', time: '16:32:04' },
                  { recipient: '+91 99002 45***', template: 'callback_acknowledgement', status: 'Delivered', statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-200', time: '16:16:30' },
                  { recipient: '+91 98801 00***', template: 'missed_call_followup', status: 'Failed (Opt-out)', statusColor: 'bg-zinc-100 text-zinc-600 border-zinc-200', time: '15:58:20' },
                ].map((row, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-zinc-950 text-xs">{row.recipient}</div>
                      <div className="text-[11px] text-zinc-500">{row.template}</div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${row.statusColor}`}>
                        {row.status}
                      </span>
                      <div className="text-[10px] text-zinc-400 mt-1">{row.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* How Call Outcomes Trigger Workflows */}
              <div className="mt-6 p-4 rounded-2xl bg-zinc-100 border border-zinc-200 text-xs text-zinc-700 leading-relaxed font-sans">
                <span className="font-bold text-zinc-950 block mb-1">Outcome Trigger Logic:</span>
                When an AI call concludes with disposition <code>"Appointment Booked"</code>, the platform automatically queues template <code>#WA-CONFIRM</code>. If the customer is unreachable, an alternative SMS or reminder trigger can be assigned.
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
              <span>Template Compliance Check</span>
              <span className="text-zinc-900 font-semibold">100% Opt-In Enforced</span>
            </div>
          </div>
        </div>
      </div>

      {/* Important Messaging Note */}
      <div className="mb-16 rounded-2xl bg-zinc-100 border border-zinc-300 p-4 sm:p-5 flex items-start gap-3 text-xs text-zinc-700">
        <ShieldAlert className="w-5 h-5 text-zinc-800 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-zinc-950 block mb-0.5">Important Messaging Note:</span>
          WhatsApp functionality depends on the connected WhatsApp Business account, approved templates where required, customer consent, and applicable Meta messaging rules. WhatsApp automation is subject to plan configuration and third-party Meta carrier terms.
        </div>
      </div>

      {/* Potential Use Cases Grid (5 Items) */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Applications</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Potential Use Cases
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {potentialUseCases.map((uc, idx) => {
            const Icon = uc.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 transition-all">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zinc-900" />
                </div>
                <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Case 0{idx + 1}</div>
                <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{uc.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{uc.description}</p>
              </div>
            );
          })}

          {/* Business Value Highlight Card */}
          <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">Business Value</div>
              <h3 className="text-base font-bold text-white mb-2">Unified Voice & Messaging</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Coordinate voice and messaging workflows while keeping customer interactions organized in a single system of record.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-300">
              <span>Coordinated Channels</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    </PlatformLayout>
  );
};
