'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Sparkles,
  Search,
  X,
  HelpCircle,
  MessageSquare,
  ArrowRight,
  Copy,
  Check,
  ThumbsUp,
} from 'lucide-react';
import { faqs } from '@/config/site';

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };
const categories = ['All', 'Services & Delivery', 'Security & SLA', 'Pricing & Billing'];

export function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ [key: string]: boolean }>({});

  // Filter FAQs based on search query & active category
  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (selectedCategory === 'All') return true;

      const content = `${faq.question} ${faq.answer}`.toLowerCase();
      if (selectedCategory === 'Services & Delivery') {
        return content.includes('process') || content.includes('team') || content.includes('onboard') || content.includes('deliver');
      }
      if (selectedCategory === 'Security & SLA') {
        return content.includes('security') || content.includes('sla') || content.includes('compliance') || content.includes('uptime');
      }
      if (selectedCategory === 'Pricing & Billing') {
        return content.includes('cost') || content.includes('price') || content.includes('contract') || content.includes('model');
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopy = (question: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(question);
    setCopiedId(question);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFeedback = (question: string, val: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    setFeedback((prev) => ({ ...prev, [question]: val }));
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-28 bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Background Decorative Ambient Glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -z-10 h-[450px] w-[800px] bg-cyan-500/10 blur-[130px] rounded-full" />

      <div className="container relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 backdrop-blur shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-cyan-500 animate-pulse" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl leading-tight">
            Clear answers to your{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
              cloud questions
            </span>
          </h2>

          <p className="text-pretty text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Everything you need to know about our engineering approach, SLAs, and engagement models.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="mt-10 relative max-w-xl mx-auto">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-4 w-4 text-zinc-400 dark:text-zinc-500 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions by keyword (e.g., SLA, AWS, security)..."
              className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/80 pl-11 pr-10 py-3.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Category Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 outline-none ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFaqCategory"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md"
                    transition={springConfig}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          {filteredFaqs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full space-y-4">
              {filteredFaqs.map((faq) => (
                <AccordionItem
                  key={faq.question}
                  value={faq.question}
                  className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 px-6 transition-all duration-200 data-[state=open]:border-cyan-500/50 data-[state=open]:shadow-md dark:data-[state=open]:bg-zinc-900"
                >
                  <AccordionTrigger className="text-left text-base font-bold text-zinc-950 dark:text-zinc-100 hover:text-cyan-600 dark:hover:text-cyan-400 py-5 transition-colors">
                    <span>{faq.question}</span>
                  </AccordionTrigger>

                  <AccordionContent className="pb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <p>{faq.answer}</p>

                    {/* Interactive Helpful Bar */}
                    <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/60 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
                      <div className="flex items-center gap-2">
                        <span>Was this answer helpful?</span>
                        <button
                          onClick={(e) => handleFeedback(faq.question, true, e)}
                          className={`flex items-center gap-1 rounded-md px-2 py-1 transition-colors ${
                            feedback[faq.question] === true
                              ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-bold'
                              : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <ThumbsUp className="h-3 w-3" />
                          <span>Yes</span>
                        </button>
                      </div>

                      <button
                        onClick={(e) => handleCopy(faq.question, e)}
                        className="flex items-center gap-1 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
                      >
                        {copiedId === faq.question ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-cyan-500" />
                            <span className="text-cyan-500 font-semibold">Copied link</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy question</span>
                          </>
                        )}
                      </button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            /* Search Zero State */
            <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center space-y-3 bg-zinc-50/50 dark:bg-zinc-900/30">
              <HelpCircle className="mx-auto h-8 w-8 text-zinc-400 dark:text-zinc-600" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">No matching questions found</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
                We couldn&apos;t find answers matching &ldquo;{searchQuery}&rdquo;. Try adjusting your search query or ask our engineering team directly.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-2 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                Clear search filters
              </button>
            </div>
          )}
        </motion.div>

        {/* Direct Engineering Support CTA Card */}
        <div className="mt-14 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-zinc-50 via-white to-cyan-50/30 dark:from-zinc-900 dark:via-zinc-900 dark:to-cyan-950/20 p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
              <MessageSquare className="h-4 w-4" />
              <span>Still have questions?</span>
            </div>
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
              Talk directly with a Principal Cloud Architect
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              No sales pitches — just technical clarity on your environment and architecture goals.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 dark:bg-white px-5 py-3 text-xs font-bold text-white dark:text-zinc-950 shadow-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shrink-0"
          >
            <span>Book 15-Min Technical Call</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}