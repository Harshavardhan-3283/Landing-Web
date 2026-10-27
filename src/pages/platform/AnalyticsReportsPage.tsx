import React, { useState } from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  BarChart3, 
  PhoneCall, 
  Clock, 
  CalendarCheck, 
  TrendingUp, 
  Download, 
  CheckCircle2, 
  Info,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface AnalyticsReportsPageProps {
  onOpenDemo?: () => void;
}

export const AnalyticsReportsPage: React.FC<AnalyticsReportsPageProps> = ({ onOpenDemo }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  const metricExplanations = [
    {
      metric: 'Total Calls & Call Outcomes',
      whatItExplains: 'Shows the aggregate volume of inbound and outbound attempts, segmented into answered, busy, no answer, and qualified leads. Helps spot connection patterns.',
      icon: PhoneCall,
    },
    {
      metric: 'AI Calling Minutes & Usage',
      whatItExplains: 'Tracks billable voice minutes consumed against your subscription tier. Helps plan capacity and prevent budget surprises.',
      icon: Clock,
    },
    {
      metric: 'Appointment Bookings & Callbacks',
      whatItExplains: 'Measures high-intent conversion efficiency: how many calls translated directly into scheduled calendar visits or scheduled call follow-ups.',
      icon: CalendarCheck,
    },
    {
      metric: 'Call Completion & Unsuccessful Trends',
      whatItExplains: 'Visualizes daily connection success rates and drop-off reasons so teams can refine dialing schedules and lead list cleanliness.',
      icon: TrendingUp,
    },
    {
      metric: 'Project-Level Performance & Reports',
      whatItExplains: 'Compares performance across different business units, campaigns, and client tenants with one-click exportable spreadsheets.',
      icon: Layers,
    },
  ];

  return (
    <PlatformLayout
      category="FEATURES"
      title="Analytics & Reports"
      headline="Turn Calling Activity into Business Insights"
      description="Understand how your AI calling operations perform through centralized reporting and usage analytics. Monitor activity, identify follow-up gaps, and make informed decisions based on recorded outcomes."
      ctaText="Explore Analytics"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'Call History & Recordings', href: '/platform/call-history-recordings' }}
      nextPage={{ title: 'Website Form Integration', href: '/platform/website-form-integration' }}
    >
      {/* Analytics-Focused Hero with Dashboard Preview */}
      <div className="mb-20">
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 text-white shadow-2xl">
          {/* Header Controls */}
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">DevDoes Performance Intelligence</h3>
                <span className="text-xs font-mono text-zinc-400">Illustrative Dashboard Data • Filtered View</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center p-1 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono">
                {(['7d', '30d', '90d'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-3 py-1 rounded-lg cursor-pointer ${
                      selectedPeriod === period ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {period.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                onClick={() => alert('Demo mockup: In live workspace, downloads Excel summary report.')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export Report</span>
              </button>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">Total Calls Initiated</div>
              <div className="text-2xl font-bold font-mono text-white">4,280</div>
              <div className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                <span>3,912 completed (91.4%)</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">AI Calling Minutes</div>
              <div className="text-2xl font-bold font-mono text-white">9,842 m</div>
              <div className="text-[11px] text-zinc-400 mt-1">
                Avg duration: 2m 18s / call
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">Appointments Booked</div>
              <div className="text-2xl font-bold font-mono text-white">618</div>
              <div className="text-[11px] text-emerald-400 mt-1">
                +142 scheduled callbacks
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">Outcome Distribution</div>
              <div className="text-2xl font-bold font-mono text-white">74.2%</div>
              <div className="text-[11px] text-zinc-400 mt-1">
                Positive engagement outcome
              </div>
            </div>
          </div>

          {/* Dual Panel: Illustrative Trend Chart & Project Performance Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4">
            {/* Trend Chart (Left 7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-zinc-900/90 border border-zinc-800 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-semibold text-zinc-200">Daily Calling Volume & Appointments Trend</div>
                <span className="text-xs font-mono text-zinc-500">Sample Data</span>
              </div>

              {/* Simplified Bar Visualization */}
              <div className="h-44 flex items-end gap-2 pt-6 pb-2 border-b border-zinc-800">
                {[
                  { day: 'Mon', h: 65, appts: 12 },
                  { day: 'Tue', h: 80, appts: 18 },
                  { day: 'Wed', h: 95, appts: 24 },
                  { day: 'Thu', h: 88, appts: 21 },
                  { day: 'Fri', h: 90, appts: 22 },
                  { day: 'Sat', h: 55, appts: 9 },
                  { day: 'Sun', h: 30, appts: 4 },
                  { day: 'Mon', h: 72, appts: 16 },
                  { day: 'Tue', h: 84, appts: 19 },
                  { day: 'Wed', h: 100, appts: 27 },
                  { day: 'Thu', h: 92, appts: 23 },
                  { day: 'Fri', h: 86, appts: 20 },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div
                      style={{ height: `${bar.h}%` }}
                      className="w-full bg-zinc-700 group-hover:bg-zinc-500 rounded-t transition-all relative"
                    >
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-zinc-950 border border-zinc-700 text-[10px] font-mono px-1.5 py-0.5 rounded text-white whitespace-nowrap pointer-events-none z-10">
                        {bar.appts} appts
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 text-[11px] font-mono text-zinc-400">
                <span>Showing 12 consecutive dialing days</span>
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded bg-zinc-700" /> Calls
                  <span className="w-2.5 h-2.5 rounded bg-emerald-400" /> Bookings
                </span>
              </div>
            </div>

            {/* Project Performance Table (Right 5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="font-semibold text-zinc-200">PROJECT BREAKDOWN</span>
                  <span className="text-zinc-500">Live Workspaces</span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  {[
                    { project: 'Bangalore Luxury Homes', calls: '1,840', minutes: '4,210', appts: '304' },
                    { project: 'Orthopedic Clinic Hotline', calls: '1,420', minutes: '2,980', appts: '210' },
                    { project: 'EdTech Admissions Q4', calls: '1,020', minutes: '2,652', appts: '104' },
                  ].map((p, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800/80">
                      <div className="font-bold text-white mb-1.5 text-xs font-sans">{p.project}</div>
                      <div className="grid grid-cols-3 gap-2 text-[11px] text-zinc-400">
                        <div>Calls: <span className="text-zinc-200">{p.calls}</span></div>
                        <div>Mins: <span className="text-zinc-200">{p.minutes}</span></div>
                        <div>Booked: <span className="text-emerald-400 font-bold">{p.appts}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>Total 3 Active Projects</span>
                <button
                  onClick={() => alert('Demo mockup: In live workspace, exports filtered rows.')}
                  className="hover:text-white underline cursor-pointer"
                >
                  Download CSV
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Illustrative Notice Card */}
      <div className="mb-16 rounded-2xl bg-zinc-100 border border-zinc-300 p-4 sm:p-5 flex items-start gap-3 text-xs text-zinc-700">
        <Info className="w-5 h-5 text-zinc-800 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-zinc-950 block mb-0.5">Illustrative Sample Data:</span>
          Charts and numbers above represent illustrative product interface previews. Actual calling results, conversions, and call duration vary according to your customer base, lead sources, and configured scripts.
        </div>
      </div>

      {/* Metric Breakdown & Explanations */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Telemetry Metrics</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            What Each Metric Helps You Understand
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metricExplanations.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 transition-all">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zinc-900" />
                </div>
                <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Metric 0{idx + 1}</div>
                <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{item.metric}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{item.whatItExplains}</p>
              </div>
            );
          })}

          {/* Business Value Highlight Card */}
          <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">Business Value</div>
              <h3 className="text-base font-bold text-white mb-2">Data-Driven Decision Making</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Give decision-makers a clearer view of calling efficiency, appointment activity, and usage. Spot follow-up gaps and optimize marketing spend across campaigns.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-300">
              <span>Operational Clarity</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    </PlatformLayout>
  );
};
