import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export const FAQ: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  });

  return (
    <section id="faqs" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/20 bg-zinc-900 text-xs font-bold text-white uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-white" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Frequently Asked Questions.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            Straightforward answers regarding our AI calling technology, integrations, and deployment capabilities.
          </p>

          {/* Monochrome Search Filter */}
          <div className="max-w-md mx-auto pt-4">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g., WhatsApp, recording, demo)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-white/20 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors font-sans"
              />
            </div>
          </div>
        </div>

        {/* 10 FAQ Accordion Items */}
        <div className="mt-12 space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-zinc-900 border-white'
                    : 'bg-zinc-950 border-white/10 hover:border-white/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-bold text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-white text-black border-white rotate-180'
                        : 'bg-zinc-900 border-white/20 text-white'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-zinc-300 leading-relaxed border-t border-white/10 font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-10 text-zinc-500 text-sm">
              No matching questions found for "{searchQuery}".
            </div>
          )}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-950 border border-white/20 text-center sm:flex sm:items-center sm:justify-between gap-4">
          <div className="text-left mb-4 sm:mb-0">
            <h4 className="text-base font-bold text-white">Have a specific technical question?</h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Our engineering team is happy to review your telephony or CRM integration setup.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-colors border border-white"
          >
            <span>Ask During Demo</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </section>
  );
};
