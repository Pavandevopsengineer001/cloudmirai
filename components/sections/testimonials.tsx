'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, Quote, Building2, CheckCircle2 } from 'lucide-react';
import { testimonials } from '@/config/site';

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };

// Filter categories for interactive toggling
const filterCategories = ['All Stories', 'Cloud Architecture', 'DevOps & SRE', 'Security'];

export function Testimonials() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All Stories');
  const [mousePositions, setMousePositions] = useState<{ [key: string]: { x: number; y: number } }>({});

  const handleMouseMove = (author: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePositions((prev) => ({
      ...prev,
      [author]: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      },
    }));
  };

  // Safe fallback filtering logic
  const filteredTestimonials = testimonials.filter((t) => {
    if (selectedFilter === 'All Stories') return true;
    const searchString = `${t.role} ${t.company} ${t.quote}`.toLowerCase();
    if (selectedFilter === 'Cloud Architecture') return searchString.includes('cloud') || searchString.includes('migration') || searchString.includes('aws');
    if (selectedFilter === 'DevOps & SRE') return searchString.includes('devops') || searchString.includes('deploy') || searchString.includes('pipeline');
    if (selectedFilter === 'Security') return searchString.includes('security') || searchString.includes('compliance') || searchString.includes('zero');
    return true;
  });

  return (
    <section className="relative overflow-hidden border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/60 py-20 lg:py-28 transition-colors duration-300">
      
      {/* Background Decorative Ambient Glows */}
      <div className="pointer-events-none absolute left-1/3 top-1/4 -z-10 h-[500px] w-[500px] bg-cyan-500/10 blur-[140px] rounded-full" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 -z-10 h-[400px] w-[400px] bg-indigo-500/10 blur-[120px] rounded-full" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 backdrop-blur shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-cyan-500 animate-pulse" />
            <span>CUSTOMER SUCCESS</span>
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl leading-tight">
            Trusted by enterprise engineering{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
              teams worldwide
            </span>
          </h2>

          <p className="text-pretty text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Discover how CTOs, VP of Engineering, and Platform Leaders accelerate cloud maturity with CloudMirai.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filterCategories.map((category) => {
            const isActive = selectedFilter === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedFilter(category)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTestimonialFilter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md"
                    transition={springConfig}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Layout Grid */}
        <motion.div layout className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          <AnimatePresence mode="popLayout">
            {filteredTestimonials.map((t, i) => {
              const mousePos = mousePositions[t.author] || { x: 0, y: 0 };
              const initials = t.author
                .split(' ')
                .map((n) => n[0])
                .join('')
                .substring(0, 2);

              return (
                <motion.figure
                  layout
                  key={t.author}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ ...springConfig, delay: i * 0.04 }}
                  onMouseMove={(e) => handleMouseMove(t.author, e)}
                  className="break-inside-avoid relative group"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/80 p-6 shadow-sm transition-all duration-300 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5">
                    
                    {/* Interactive Cursor Spotlight Glow Effect */}
                    <div
                      className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.12), transparent 80%)`,
                      }}
                    />

                    {/* Card Header: Rating + Verification Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-amber-400">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>

                      <div className="flex items-center gap-1 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 px-2.5 py-0.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                        <CheckCircle2 className="h-3 w-3 text-cyan-500" />
                        <span>Verified Partner</span>
                      </div>
                    </div>

                    {/* Quote Content */}
                    <blockquote className="relative mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      <Quote className="absolute -top-1 -left-2 h-6 w-6 text-zinc-200 dark:text-zinc-800/80 -z-10 rotate-180" />
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>

                    {/* Author Metadata Footer */}
                    <figcaption className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {/* Dynamic Avatar with Initials */}
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-xs font-bold text-white shadow-sm ring-2 ring-cyan-500/20">
                          {initials}
                        </div>

                        <div>
                          <p className="text-sm font-bold text-zinc-950 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                            {t.author}
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                            {t.role}
                          </p>
                        </div>
                      </div>

                      {/* Company Tag */}
                      <div className="flex items-center gap-1 text-xs font-semibold text-zinc-400 dark:text-zinc-500">
                        <Building2 className="h-3.5 w-3.5" />
                        <span>{t.company}</span>
                      </div>
                    </figcaption>
                  </div>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}