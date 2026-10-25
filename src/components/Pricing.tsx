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
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white text-black relative border-t border-black/10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Simple, Transparent Pricing.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto font-medium">
            Choose the plan that fits your customer communication volume. Scale smoothly with predictable rates.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl bg-zinc-950 text-white p-7 sm:p-8 flex flex-col justify-between border transition-all duration-300 relative shadow-xl hover:shadow-2xl hover:shadow-black/40 ${
                plan.popular
                  ? 'border-emerald-500/50 shadow-emerald-950/20 ring-1 ring-emerald-500/30'
                  : 'border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-emerald-500 text-zinc-950 text-[11px] font-bold tracking-wide flex items-center gap-1.5 shadow-md uppercase">
                  <Sparkles className="w-3 h-3 text-zinc-950" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                {/* Plan Name */}
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-400 font-medium">
                    {plan.unit}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed min-h-[38px]">
                  {plan.description}
                </p>

                {/* Bullets List */}
                <ul className="mt-6 space-y-3 pt-6 border-t border-zinc-800/80">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-200">
                      <span className="text-zinc-400 select-none text-base leading-none mt-0.5">•</span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Section: Footnote + CTA */}
              <div className="mt-8 pt-5 border-t border-zinc-900 space-y-4">
                <p className="text-[11px] sm:text-xs text-zinc-500 leading-relaxed min-h-[32px]">
                  {plan.footnote}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenDemo?.(plan.name)}
                  className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-zinc-200 shadow-lg'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-700/80'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
