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
    <section id="faqs" className="py-28 bg-white text-black relative border-t border-black/10">
      <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-black/20 bg-zinc-100 text-xs font-bold text-black uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-black" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Frequently Asked Questions.
          </h2>

          <p className="text-base sm:text-lg text-zinc-700 font-medium">
            Straightforward answers regarding our AI calling technology, integrations, and deployment capabilities.
          </p>

          {/* Monochrome Search Filter */}
          <div className="max-w-md mx-auto pt-4">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g., WhatsApp, recording, demo)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black transition-colors font-sans"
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
                    ? 'bg-zinc-100 border-black'
                    : 'bg-zinc-50 border-zinc-300 hover:border-black'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-bold text-black">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-black text-white border-black rotate-180'
                        : 'bg-white border-zinc-300 text-black'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-zinc-700 leading-relaxed border-t border-zinc-200 font-normal">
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
        <div className="mt-12 p-6 rounded-2xl bg-zinc-50 border border-zinc-300 text-center sm:flex sm:items-center sm:justify-between gap-4">
          <div className="text-left mb-4 sm:mb-0">
            <h4 className="text-base font-bold text-black">Have a specific technical question?</h4>
            <p className="text-xs text-zinc-600 mt-0.5">
              Our engineering team is happy to review your telephony or CRM integration setup.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-black hover:bg-zinc-800 transition-colors border border-black"
          >
            <span>Ask During Demo</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};
