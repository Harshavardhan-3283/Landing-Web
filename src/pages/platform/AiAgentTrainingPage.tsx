import React, { useState } from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  Sliders, 
  BookOpen, 
  Bot, 
  CheckCircle2, 
  HelpCircle, 
  Globe, 
  Briefcase,
  Layers
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface AiAgentTrainingPageProps {
  onOpenDemo?: () => void;
}

export const AiAgentTrainingPage: React.FC<AiAgentTrainingPageProps> = ({ onOpenDemo }) => {
  const [selectedTab, setSelectedTab] = useState<'instructions' | 'qualification' | 'tone'>('instructions');

  const configAreas = [
    {
      title: 'Business information, services, and frequently asked questions',
      description: 'Upload your exact services, pricing guidelines, office hours, and company FAQ documents so the agent never guesses.',
      icon: BookOpen,
    },
    {
      title: 'Conversation instructions and response behavior',
      description: 'Define precise greeting protocols, boundary constraints, escalation rules, and step-by-step conversational milestones.',
      icon: Sliders,
    },
    {
      title: 'Lead qualification questions and information collection',
      description: 'Configure mandatory discovery questions such as budget range, location preference, and purchase timeline.',
      icon: HelpCircle,
    },
    {
      title: 'Language, tone, and conversation objectives',
      description: 'Select professional or consultative speech cadence, conversational pacing, and objective prioritization depending on supported capabilities.',
      icon: Globe,
    },
    {
      title: 'Project-specific workflows and appointment instructions',
      description: 'Assign unique appointment availability buffers, specialist allocation, and custom booking rules per project campaign.',
      icon: Layers,
    },
  ];

  return (
    <PlatformLayout
      category="FEATURES"
      title="AI Agent Training"
      headline="An AI Agent That Understands Your Business"
      description="Configure how your AI voice agent communicates, what information it provides, and how it handles different customer scenarios. Tailor agent behavior to each project, service, and business workflow."
      ctaText="Customize Your AI Agent"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'Lead-to-Appointment Workflow', href: '/platform/lead-to-appointment' }}
      nextPage={{ title: 'Call History & Recordings', href: '/platform/call-history-recordings' }}
    >
      {/* Two-Column Hero / Configuration Dashboard Mockup */}
      <div className="mb-20">
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 text-white shadow-2xl">
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div className="flex items-center space-x-3">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <h3 className="text-base font-bold text-white">AI Voice Agent Configuration Studio</h3>
                <span className="text-xs font-mono text-zinc-400">Project: Premium Real Estate & Healthcare</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-900 border border-zinc-800">
              <button
                onClick={() => setSelectedTab('instructions')}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  selectedTab === 'instructions' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Instructions
              </button>
              <button
                onClick={() => setSelectedTab('qualification')}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  selectedTab === 'qualification' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Qualification
              </button>
              <button
                onClick={() => setSelectedTab('tone')}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  selectedTab === 'tone' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Tone & Guardrails
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
            {/* Left 6 cols: Configured Business Instructions */}
            <div className="lg:col-span-6 rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs font-mono text-zinc-400">
                  <span>INPUT: BUSINESS DIRECTIVES & KNOWLEDGE</span>
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">Live Config</span>
                </div>

                {selectedTab === 'instructions' && (
                  <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs font-mono leading-relaxed text-zinc-300 space-y-2">
                    <p className="text-emerald-400">// Primary Agent Role & Rules</p>
                    <p>ROLE: You are DevDoes Advisor representing Kar Nipuna Executive Offices.</p>
                    <p>GREETING: Politely introduce yourself, verify caller identity, and ask if they have 2 minutes to discuss their workspace query.</p>
                    <p>SERVICES: 25-100 seater managed desks, enterprise private cabins, meeting room rentals.</p>
                    <p>PRICING: Starting at ₹8,500/seat/month. Never quote arbitrary discounts without manager signoff.</p>
                  </div>
                )}

                {selectedTab === 'qualification' && (
                  <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs font-mono leading-relaxed text-zinc-300 space-y-2">
                    <p className="text-emerald-400">// Lead Qualification Rules</p>
                    <p>1. Team Size: Must verify number of workstations required (minimum 10 seats).</p>
                    <p>2. Move-in Window: Check if moving within 30 days or beyond 60 days.</p>
                    <p>3. Budget Range: Confirm if allocated budget exceeds ₹7,500 per seat.</p>
                    <p>ACTION: If all 3 verified, offer Tuesday 2:00 PM or Thursday 11:00 AM on-site tour.</p>
                  </div>
                )}

                {selectedTab === 'tone' && (
                  <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs font-mono leading-relaxed text-zinc-300 space-y-2">
                    <p className="text-emerald-400">// Tone, Speech & Guardrails</p>
                    <p>TONE: Professional, courteous, empathetic, concise.</p>
                    <p>PACING: 1.05x natural cadence with conversational backchanneling ("I understand", "Certainly").</p>
                    <p>SAFETY GUARDRAIL: Refuse legal, financial, or tax advice; gently steer back to workspace features.</p>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
                <span>Config Revision: v2.4</span>
                <span className="text-emerald-400">Synced to Voice Core</span>
              </div>
            </div>

            {/* Right 6 cols: Resulting AI Spoken Response */}
            <div className="lg:col-span-6 rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs font-mono text-zinc-400">
                  <span>OUTPUT: SAMPLE AI CALL REACTION</span>
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">Natural Audio</span>
                </div>

                <div className="space-y-3 font-sans">
                  <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs">
                    <span className="text-zinc-500 font-mono text-[10px] block mb-1">CALLER INQUIRY</span>
                    <p className="text-zinc-300">
                      "We need space for 35 engineers in Indiranagar starting next month. Can you give me a ballpark rate?"
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs">
                    <span className="text-emerald-400 font-mono text-[10px] block mb-1">AI VOICE AGENT (EXECUTION)</span>
                    <p className="text-white leading-relaxed">
                      "We have a dedicated 40-seater private wing at our Indiranagar campus available from the 1st of next month. Dedicated seats start at ₹8,500 per month including high-speed fiber, meeting credits, and 24/7 access. Would you like me to book a 20-minute walkthrough for your admin head tomorrow at 3 PM?"
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="text-zinc-300">Matched 3 directives • 0 hallucination</span>
                <span className="text-emerald-400">Policy Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why It Matters Callout */}
      <div className="mb-16 rounded-3xl border border-zinc-950 bg-zinc-950 text-white p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono mb-3">
            <Bot className="w-3.5 h-3.5 text-zinc-200" />
            <span>Why It Matters</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mb-2">
            Business-Defined Instructions Over Generic Calling Scripts
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Your AI agent follows business-defined instructions instead of relying on a generic calling script. It adapts naturally to customer interruptions, asks qualifying questions with discretion, and respects your specific operational rules.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 font-mono text-xs text-zinc-300 shrink-0">
          <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            100% Policy Adherence
          </div>
          <div className="text-zinc-400 text-[11px]">No off-topic drift or rogue claims</div>
        </div>
      </div>

      {/* What You Can Configure (5 Areas) */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Configuration Scope</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            What You Can Configure
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {configAreas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 transition-all">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zinc-900" />
                </div>
                <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Scope 0{idx + 1}</div>
                <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{area.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{area.description}</p>
              </div>
            );
          })}

          {/* Project-Specific Configuration Card */}
          <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950 text-white flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Scope 06</div>
              <h3 className="text-base font-bold text-white mb-2 leading-snug">Project-Specific Tailoring</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Run different agents for separate brands or campaigns with distinct voices, calendars, and instructions in independent workspaces.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800 text-[11px] font-mono text-zinc-300">
              Multi-Agent Architecture
            </div>
          </div>
        </div>
      </div>
    </PlatformLayout>
  );
};
