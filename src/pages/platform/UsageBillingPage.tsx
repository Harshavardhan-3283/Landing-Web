import React from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  CreditCard, 
  Clock, 
  BarChart3, 
  Receipt, 
  FileText, 
  Layers
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface UsageBillingPageProps {
  onOpenDemo?: () => void;
}

export const UsageBillingPage: React.FC<UsageBillingPageProps> = ({ onOpenDemo }) => {
  const keyFeatures = [
    {
      title: 'View your current subscription plan',
      description: 'Check active plan status, concurrency limits, included features, and renewal dates at a glance.',
      icon: CreditCard,
    },
    {
      title: 'Monitor included and consumed calling minutes',
      description: 'Transparent meter showing billable AI voice minutes used in real-time across all campaigns.',
      icon: Clock,
    },
    {
      title: 'Review usage over selected periods',
      description: 'Inspect daily, weekly, or billing cycle consumption patterns to anticipate scaling requirements.',
      icon: BarChart3,
    },
    {
      title: 'Track applicable additional usage charges',
      description: 'Clear visibility into extra minutes utilized beyond included thresholds based on your agreed contract terms.',
      icon: Receipt,
    },
    {
      title: 'Access billing records and invoices where supported',
      description: 'Download official tax receipts and periodic invoices directly from your client workspace where supported.',
      icon: FileText,
    },
    {
      title: 'Choose a plan that fits your calling requirements',
      description: 'Easily transition between Starter, Growth, or Business tiers as your operational call volume expands.',
      icon: Layers,
    },
  ];

  return (
    <PlatformLayout
      category="INTEGRATIONS & MANAGEMENT"
      title="Usage & Billing"
      headline="Clear Usage. Predictable Calling Costs."
      description="Monitor your AI calling consumption and understand how usage relates to your subscription. DevDoes brings calling-minute tracking, plan information, and billing visibility into one place."
      ctaText="View Subscription Plans"
      onCtaClick={() => navigate('/', '#pricing')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'Projects & Team Management', href: '/platform/projects-team-management' }}
      nextPage={{ title: 'Platform Overview', href: '/platform/overview' }}
    >
      {/* Hero Visual: Subscription and Usage Dashboard Mockup */}
      <div className="mb-20">
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 text-white shadow-2xl">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">DevDoes Subscription & Minute Telemetry</h3>
                <span className="text-xs font-mono text-zinc-400">Current Plan: Growth Tier (₹7,999 / mo)</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                Plan Active • Renews Nov 1st
              </span>
            </div>
          </div>

          {/* 4 Metric Cards for Usage */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">Included Calling Minutes</div>
              <div className="text-2xl font-bold font-mono text-white">1,000 m</div>
              <div className="text-[11px] text-zinc-400 mt-1">Growth Subscription Tier</div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">Used Minutes (Billing Cycle)</div>
              <div className="text-2xl font-bold font-mono text-white">680 m</div>
              <div className="text-[11px] text-emerald-400 mt-1">68.0% Consumed</div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">Remaining Plan Minutes</div>
              <div className="text-2xl font-bold font-mono text-white">320 m</div>
              <div className="text-[11px] text-zinc-400 mt-1">Sufficient for ~140 calls</div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-400 mb-1">Current Billing Period</div>
              <div className="text-xl font-bold font-mono text-white">Oct 01 – Oct 31</div>
              <div className="text-[11px] text-zinc-400 mt-1">5 days remaining</div>
            </div>
          </div>

          {/* Dual Panel: Usage Gauge / Period Chart & Billing Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-4">
            {/* Usage Progress Gauge (Left 7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-zinc-900/90 border border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-semibold text-zinc-200">Calling Minute Consumption Progress</div>
                  <span className="text-xs font-mono text-zinc-400">680 / 1,000 mins</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden mb-4">
                  <div className="bg-white h-full rounded-full transition-all" style={{ width: '68%' }} />
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Active Calling Projects:</span>
                    <span className="text-white">3 / 10 projects used</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Simultaneous Call Concurrency:</span>
                    <span className="text-white">Peak 8 / 10 channels</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">WhatsApp Follow-Up Automation:</span>
                    <span className="text-emerald-400">Active</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
                <span>Usage refreshed every 60s</span>
                <span className="text-zinc-300">No unexpected overage</span>
              </div>
            </div>

            {/* Billing Summary Box (Right 5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="font-semibold text-zinc-200">INVOICE & PLAN DETAILS</span>
                  <span className="text-zinc-500">Auto-Pay Active</span>
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                    <div>
                      <div className="text-white font-bold font-sans">Growth Plan Monthly</div>
                      <div className="text-[11px] text-zinc-500">1,000 AI minutes included</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-white">₹7,999</div>
                      <div className="text-[10px] text-zinc-500">per month</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                    <div>
                      <div className="text-white font-bold font-sans">Additional Minutes</div>
                      <div className="text-[11px] text-zinc-500">Applicable beyond 1,000 min</div>
                    </div>
                    <div className="text-right text-[11px] text-zinc-400">
                      Standard Rate
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono">
                <span className="text-zinc-400">Invoice #INV-2026-10</span>
                <button
                  onClick={() => alert('Demo mockup: In live workspace, downloads PDF invoice.')}
                  className="text-white underline cursor-pointer"
                >
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How Customers Monitor Usage Against Their Subscription Plan */}
      <div className="mb-20 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold">Budget Predictability</span>
          <h2 className="text-2xl font-black text-zinc-950 mt-1">
            How Usage Relates to Your Subscription
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Stay in control of your voice budget without hidden surprises. DevDoes displays minute balances transparently so teams can adjust calling cadences in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm">
            <h4 className="font-bold text-zinc-950 text-sm mb-1.5">1. Pre-Packaged Minute Allowance</h4>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Every monthly plan comes with an allocated pool of calling minutes (Starter: 250m, Growth: 1,000m, Business: 2,500m) available for both inbound and outbound calls.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm">
            <h4 className="font-bold text-zinc-950 text-sm mb-1.5">2. Real-Time Depletion Tracking</h4>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Completed calls update your minute balance instantaneously. You can review project-level consumption to see exactly which campaigns drive usage.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm">
            <h4 className="font-bold text-zinc-950 text-sm mb-1.5">3. Flexible Plan Transitions</h4>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Scale up to higher concurrency and expanded minute caps anytime your calling requirements increase, or switch to customized volume tiers.
            </p>
          </div>
        </div>
      </div>

      {/* 6 Key Features Grid */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Key Features</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Usage & Billing Capabilities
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
        </div>
      </div>
    </PlatformLayout>
  );
};
