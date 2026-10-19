import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export const FAQ: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1']);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  });

  const midPoint = Math.ceil(filteredFaqs.length / 2);
  const leftFaqs = filteredFaqs.slice(0, midPoint);
  const rightFaqs = filteredFaqs.slice(midPoint);

  const renderFaqCard = (faq: (typeof FAQ_ITEMS)[0]) => {
    const isHovered = hoveredId === faq.id;
    const isPinned = openIds.includes(faq.id);
    const isOpen = isHovered || isPinned;
    const isAnyHovered = hoveredId !== null;

    return (
      <div
        key={faq.id}
        onMouseEnter={() => setHoveredId(faq.id)}
        className={`group rounded-2xl border transition-all duration-300 ease-out overflow-hidden cursor-pointer ${
          isHovered
            ? 'bg-white border-blue-600 scale-[1.015] sm:scale-[1.02] shadow-2xl shadow-blue-500/20 z-20'
            : isOpen
            ? 'bg-white border-blue-500 shadow-xl shadow-blue-500/10 z-10'
            : isAnyHovered
            ? 'bg-white border-zinc-200 opacity-75 shadow-sm z-0'
            : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-md z-0'
        }`}
      >
        <button
          type="button"
          onClick={() => toggleAccordion(faq.id)}
          className="w-full px-5 py-4.5 flex items-center justify-between text-left gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
          aria-expanded={isOpen}
        >
          <span className="text-sm sm:text-base font-bold text-black leading-snug group-hover:text-blue-950 transition-colors">
            {faq.question}
          </span>
          <div
            className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-200 ${
              isOpen
                ? 'bg-blue-600 text-white border-blue-600 rotate-180 shadow-sm'
                : 'bg-zinc-100 border-zinc-200 text-zinc-600 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-200'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </div>
        </button>

        {/* Smooth height expansion for answer */}
        <div
          className={`grid transition-all duration-300 ease-out ${
            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-5 pt-1 text-sm text-zinc-700 leading-relaxed border-t border-zinc-100 font-normal">
              {faq.answer}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="faqs" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Frequently Asked Questions.
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 font-medium">
            Straightforward answers regarding our AI calling technology, integrations, and deployment capabilities.
          </p>

          {/* Search Filter */}
          <div className="max-w-md mx-auto pt-4">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g., WhatsApp, recording, demo)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-zinc-300 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-500/30 transition-colors font-sans shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* 10 FAQ Accordion Items (5 / 5 Side-by-Side) */}
        {filteredFaqs.length > 0 ? (
          <div
            className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5 items-start"
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Left Column (First 5 FAQs) */}
            <div className="space-y-4">
              {leftFaqs.map(renderFaqCard)}
            </div>

            {/* Right Column (Next 5 FAQs) */}
            <div className="space-y-4">
              {rightFaqs.map(renderFaqCard)}
            </div>
          </div>
        ) : (
          <div className="text-center py-10 text-zinc-500 text-sm mt-8">
            No matching questions found for "{searchQuery}".
          </div>
        )}

        {/* Still have questions CTA */}
        <div className="mt-14 p-6 rounded-2xl bg-white border border-zinc-200 text-center sm:flex sm:items-center sm:justify-between gap-4 max-w-4xl mx-auto shadow-xl">
          <div className="text-left mb-4 sm:mb-0">
            <h4 className="text-base font-bold text-black">Have a specific technical question?</h4>
            <p className="text-xs text-zinc-600 mt-0.5">
              Our engineering team is happy to review your telephony or CRM integration setup.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-black hover:bg-zinc-800 transition-colors border border-black shadow-md hover:shadow-black/20 cursor-pointer"
          >
            <span>Ask During Demo</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};
