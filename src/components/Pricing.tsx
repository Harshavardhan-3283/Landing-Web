import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface PricingProps {
  onOpenDemo?: (planName?: string) => void;
}

interface Plan {
  id: string;
  name: string;
  price: string;
  unit: string;
  description: string;
  popular?: boolean;
  features: string[];
  footnote: string;
  ctaText: string;
}

const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '₹2,999',
    unit: '/ month',
    description: 'For small businesses getting started with AI calling.',
    features: [
      '500 AI calling minutes included',
      'Inbound and outbound AI calls',
      'Automated lead follow-ups',
      'Appointment booking and call history',
      'Basic reports and Excel exports',
      'Standard support',
    ],
    footnote: 'Additional minutes charged separately.',
    ctaText: 'Get Started with Basic',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹7,999',
    unit: '/ month',
    description: 'For businesses automating customer communication at higher volumes.',
    popular: true,
    features: [
      '2,000 AI calling minutes included',
      'Everything in Basic',
      'Automated WhatsApp follow-ups',
      'Advanced call analytics and reports',
      'Custom AI agent instructions',
      'Priority support',
    ],
    footnote: 'Additional minutes charged separately.',
    ctaText: 'Get Started with Pro',
  },
  {
    id: 'pay-as-you-go',
    name: 'Pay as You Go',
    price: '₹3',
    unit: '/ AI calling minute',
    description: 'For businesses that prefer usage based billing without a monthly subscription.',
    features: [
      'No monthly subscription fee',
      'Pay for billable AI calling minutes',
      'Inbound and outbound AI calls',
      'Call history and outcome tracking',
      'Appointment records',
      'Upgrade to Basic or Pro anytime',
    ],
    footnote: 'WhatsApp charges and any setup fees are separate unless included in your quote.',
    ctaText: 'Start Pay as You Go',
  },
];

export const Pricing: React.FC<PricingProps> = ({ onOpenDemo }) => {
  const [hoveredPlanId, setHoveredPlanId] = React.useState<string | null>(null);

  return (
    <section id="pricing" className="py-12 sm:py-16 bg-white text-black relative border-t border-black/10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight">
            Simple, Transparent Pricing.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto font-medium">
            Choose the plan that fits your customer communication volume. Scale smoothly with predictable rates.
          </p>
        </div>

        {/* 3 Compact Pricing Cards with Dynamic Hover Expansion */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch pt-2 pb-4"
          onMouseLeave={() => setHoveredPlanId(null)}
        >
          {PLANS.map((plan) => {
            const isHovered = hoveredPlanId === plan.id;
            const isAnyHovered = hoveredPlanId !== null;

            return (
              <div
                key={plan.id}
                onMouseEnter={() => setHoveredPlanId(plan.id)}
                className={`rounded-2xl p-5 sm:p-5.5 flex flex-col justify-between border transition-all duration-300 ease-out relative cursor-pointer ${
                  isHovered
                    ? plan.popular
                      ? 'bg-zinc-900 border-emerald-400 ring-2 ring-emerald-400/60 scale-[1.05] -translate-y-2 z-30 shadow-2xl shadow-emerald-500/25'
                      : 'bg-zinc-900 border-white ring-2 ring-white/40 scale-[1.05] -translate-y-2 z-30 shadow-2xl shadow-black/80'
                    : isAnyHovered
                    ? 'bg-zinc-950 border-zinc-800/60 opacity-75 scale-[0.98] z-0 shadow-md'
                    : plan.popular
                    ? 'bg-zinc-950 border-emerald-500/50 shadow-emerald-950/20 ring-1 ring-emerald-500/30 z-10'
                    : 'bg-zinc-950 border-zinc-800 shadow-lg z-10'
                }`}
              >
                {plan.popular && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wide flex items-center gap-1 shadow-md uppercase transition-all duration-300 ${
                    isHovered
                      ? 'bg-emerald-400 text-zinc-950 ring-2 ring-emerald-300/60 scale-105'
                      : 'bg-emerald-500 text-zinc-950'
                  }`}>
                    <Sparkles className="w-2.5 h-2.5 text-zinc-950" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  {/* Plan Name */}
                  <h3 className={`text-base font-bold tracking-tight transition-colors duration-200 ${
                    isHovered ? 'text-white' : 'text-zinc-100'
                  }`}>
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="mt-2.5 flex items-baseline gap-1.5">
                    <span className={`text-3xl sm:text-3xl font-black tracking-tight transition-transform duration-200 ${
                      isHovered ? 'text-white scale-[1.02] origin-left' : 'text-white'
                    }`}>
                      {plan.price}
                    </span>
                    <span className="text-xs text-zinc-400 font-medium">
                      {plan.unit}
                    </span>
                  </div>

                  {/* Description */}
                  <p className={`text-xs mt-2 leading-relaxed min-h-[32px] transition-colors duration-200 ${
                    isHovered ? 'text-zinc-300' : 'text-zinc-400'
                  }`}>
                    {plan.description}
                  </p>

                  {/* Bullets List */}
                  <ul className="mt-4 space-y-2 pt-3.5 border-t border-zinc-800/80">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <span className={`select-none text-sm leading-none mt-0.5 transition-colors duration-200 ${
                          isHovered
                            ? plan.popular
                              ? 'text-emerald-400'
                              : 'text-white font-bold'
                            : 'text-zinc-500'
                        }`}>•</span>
                        <span className={`leading-snug transition-colors duration-200 ${
                          isHovered ? 'text-zinc-100 font-medium' : 'text-zinc-300'
                        }`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Section: Footnote + CTA */}
                <div className="mt-5 pt-3.5 border-t border-zinc-900 space-y-3">
                  <p className="text-[10px] sm:text-[11px] text-zinc-500 leading-relaxed min-h-[28px]">
                    {plan.footnote}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDemo?.(plan.name);
                    }}
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                      isHovered
                        ? 'bg-white text-black shadow-xl ring-2 ring-white/50 scale-[1.02]'
                        : plan.popular
                        ? 'bg-white text-black hover:bg-zinc-200 shadow-md'
                        : 'bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-700/80'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isHovered ? 'translate-x-1' : ''
                    }`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
