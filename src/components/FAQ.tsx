import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export const FAQ: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [initialOpen, setInitialOpen] = useState<boolean>(true);

  const handleToggle = (id: string) => {
    setInitialOpen(false);
    setHoveredId((prev) => (prev === id ? null : id));
  };

  const midPoint = Math.ceil(FAQ_ITEMS.length / 2);
  const leftFaqs = FAQ_ITEMS.slice(0, midPoint);
  const rightFaqs = FAQ_ITEMS.slice(midPoint);

  const renderFaqCard = (faq: (typeof FAQ_ITEMS)[0]) => {
    // Only first card is open initially on page load/refresh; closes on hover or when mouse leaves
    const isOpen = hoveredId === faq.id || (initialOpen && faq.id === 'faq-1' && hoveredId === null);

    return (
      <div
        key={faq.id}
        onMouseEnter={() => {
          setInitialOpen(false);
          setHoveredId(faq.id);
        }}
        onMouseLeave={() => setHoveredId(null)}
        onClick={() => handleToggle(faq.id)}
        className={`group rounded-xl border transition-all duration-300 ease-out overflow-hidden cursor-pointer ${
          isOpen
            ? 'bg-white border-blue-600 scale-[1.01] shadow-xl shadow-blue-500/20 z-10'
            : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-xs z-0'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleToggle(faq.id);
          }}
          className="w-full px-4 py-3 sm:py-3.5 flex items-center justify-between text-left gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
          aria-expanded={isOpen}
        >
          <span className={`text-xs sm:text-sm font-bold leading-snug transition-colors ${
            isOpen ? 'text-black' : 'text-zinc-900 group-hover:text-black'
          }`}>
            {faq.question}
          </span>
          <div
            className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-all duration-200 ${
              isOpen
                ? 'bg-blue-600 text-white border-blue-600 rotate-180 shadow-xs'
                : 'bg-zinc-100 border-zinc-200 text-zinc-600 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-200'
            }`}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </div>
        </button>

        {/* Smooth height expansion for answer */}
        <div
          className={`grid transition-all duration-300 ease-out ${
            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-4 pb-3.5 pt-1 text-xs sm:text-[13px] text-zinc-700 leading-relaxed border-t border-zinc-100 font-normal">
              {faq.answer}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="faqs" className="py-12 sm:py-16 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
            Frequently Asked Questions.
          </h2>
        </div>

        {/* 10 FAQ Accordion Items (5 / 5 Side-by-Side) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-start">
          {/* Left Column (First 5 FAQs) */}
          <div className="space-y-3">
            {leftFaqs.map(renderFaqCard)}
          </div>

          {/* Right Column (Next 5 FAQs) */}
          <div className="space-y-3">
            {rightFaqs.map(renderFaqCard)}
          </div>
        </div>

        {/* Still have questions CTA */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-5 rounded-xl bg-white border border-zinc-200 text-center sm:flex sm:items-center sm:justify-between gap-4 max-w-4xl mx-auto shadow-lg">
          <div className="text-left mb-3 sm:mb-0">
            <h4 className="text-sm font-bold text-black">Have a specific technical question?</h4>
            <p className="text-xs text-zinc-600 mt-0.5">
              Our engineering team is happy to review your telephony or CRM integration setup.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-black hover:bg-zinc-800 transition-colors border border-black shadow-sm cursor-pointer"
          >
            <span>Ask During Demo</span>
            <ArrowRight className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};
