import React from 'react';
import {
  Stethoscope,
  GraduationCap,
  Handshake,
  Home,
  Wrench,
  Coins,
  Check,
  ArrowRight,
} from 'lucide-react';

interface IndustriesProps {
  onOpenDemo?: () => void;
}

interface IndustryItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
}

const INDUSTRY_ITEMS: IndustryItem[] = [
  {
    id: 'healthcare',
    title: 'Hospitals & Healthcare',
    desc: 'Handle patient enquiries, assist with department selection, and schedule appointments efficiently.',
    icon: Stethoscope,
    tags: ['Patient Booking', 'Department Routing', 'Appointment Reminders'],
  },
  {
    id: 'education',
    title: 'Education & Training',
    desc: 'Manage student enquiries, share course information, and handle counselling sessions.',
    icon: GraduationCap,
    tags: ['Admissions Intake', 'Course Enquiries', 'Counselling Bookings'],
  },
  {
    id: 'sales-support',
    title: 'Sales & Customer Support',
    desc: 'Automate inbound calls, qualify prospects, and manage enquiry follow-ups.',
    icon: Handshake,
    tags: ['Lead Qualification', 'CRM Sync', 'Customer Support'],
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Property',
    desc: 'Connect with property enquiries, qualify leads, and schedule site visits.',
    icon: Home,
    tags: ['Lead Qualification', 'Site Visit Booking', 'Instant Follow-ups'],
  },
  {
    id: 'home-services',
    title: 'Home & Professional Services',
    desc: 'Respond to service enquiries, coordinate visits, and schedule callbacks.',
    icon: Wrench,
    tags: ['Estimate Requests', 'Appointment Booking', 'Service Support'],
  },
  {
    id: 'finance-insurance',
    title: 'Finance & Insurance',
    desc: 'Qualify leads, provide policy information, and schedule consultations.',
    icon: Coins,
    tags: ['Lead Qualification', 'Policy Enquiries', 'Renewal Reminders'],
  },
];

export const Industries: React.FC<IndustriesProps> = ({ onOpenDemo }) => {
  return (
    <section id="industries" className="py-14 sm:py-20 bg-white text-black relative border-t border-black/10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-block px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-700 font-bold text-xs uppercase tracking-wider mb-3.5 border border-zinc-200/60 shadow-2xs">
            Industries
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Built for Every Industry.
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-zinc-600 max-w-2xl mx-auto font-normal leading-relaxed">
            From healthcare to real estate, we help businesses of all sizes streamline customer communication and drive better results with AI voice technology.
          </p>
        </div>

        {/* 3x2 Grid of Industry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-10">
          {INDUSTRY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                onClick={onOpenDemo}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenDemo?.();
                  }
                }}
                className="rounded-2xl sm:rounded-3xl bg-white border border-zinc-200/90 p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-zinc-300 transition-all duration-200 text-left flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Top: Icon + Title + Description + Arrow Button */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-zinc-100/90 flex items-center justify-center shrink-0 text-black shadow-2xs group-hover:bg-zinc-200/60 transition-colors">
                        <Icon className="w-5 h-5 text-black" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-black tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-zinc-500 mt-1 leading-relaxed font-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Arrow circle button */}
                    <div className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center shrink-0 text-zinc-400 group-hover:text-black group-hover:border-zinc-400 group-hover:translate-x-0.5 transition-all shadow-2xs ml-1">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Divider & Bottom Checkmark Tags */}
                <div className="border-t border-zinc-100 mt-5 pt-3.5">
                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[11px] font-medium text-zinc-600">
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-zinc-800 shrink-0" strokeWidth={2.5} />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA: Explore All Industries */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={onOpenDemo}
            className="px-6 py-3 rounded-full bg-black text-white text-xs sm:text-sm font-bold flex items-center gap-2 hover:bg-zinc-800 transition-all shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer group"
          >
            <span>Explore All Industries</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
