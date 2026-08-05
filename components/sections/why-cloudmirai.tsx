'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap, ArrowUpRight, CheckCircle } from 'lucide-react';
import { valueProps } from '@/config/site';

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };

export function WhyCloudMirai() {
  const [activeProp, setActiveProp] = useState<number | null>(0);
  const [mousePositions, setMousePositions] = useState<{ [key: string]: { x: number; y: number } }>({});

  const handleMouseMove = (title: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePositions((prev) => ({
      ...prev,
      [title]: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      },
    }));
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-28 bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Background Decorative Ambient Glow */}
      <div className="pointer-events-none absolute right-10 top-1/4 -z-10 h-[400px] w-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute left-10 bottom-1/4 -z-10 h-[400px] w-[400px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column: Sticky Enterprise Narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 backdrop-blur shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-500 animate-pulse" />
              <span>WHY CLOUDMIRAI</span>
            </div>

            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl leading-tight">
              The partner enterprises trust with their{' '}
              <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
                production
              </span>
            </h2>

            <p className="text-pretty text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We are not a body shop. We are senior platform engineers who have operated cloud systems at scale — holding ourselves to the exact standards your platform demands.
            </p>

            {/* Trust Assurance Badge Box */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4 text-cyan-500" />
                <span>Enterprise SLA Commitments</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                  <span>99.99% Availability</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                  <span>&lt;15m Critical Incident SLA</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                  <span>100% IaC Compliance</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                  <span>Zero Vendor Lock-in</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Value Proposition Cards Grid */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {valueProps.map((vp, i) => {
              const Icon = vp.icon;
              const mousePos = mousePositions[vp.title] || { x: 0, y: 0 };
              const isSelected = activeProp === i;

              return (
                <motion.div
                  key={vp.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ ...springConfig, delay: i * 0.05 }}
                  onMouseMove={(e) => handleMouseMove(vp.title, e)}
                  onClick={() => setActiveProp(i)}
                  className="group relative cursor-pointer"
                >
                  <div
                    className={`relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-300 flex flex-col justify-between ${
                      isSelected
                        ? 'border-cyan-500/80 bg-white dark:bg-zinc-900 shadow-xl ring-2 ring-cyan-500/20'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40 hover:border-cyan-500/40 hover:bg-white dark:hover:bg-zinc-900 hover:shadow-lg'
                    }`}
                  >
                    {/* Interactive Cursor Following Radial Spotlight Glow */}
                    <div
                      className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.12), transparent 80%)`,
                      }}
                    />

                    <div>
                      {/* Icon & Direct Indicator */}
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border text-cyan-600 dark:text-cyan-400 transition-transform duration-300 group-hover:scale-110 ${
                            isSelected
                              ? 'border-cyan-500 bg-cyan-500 text-white'
                              : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-800'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>

                        <Zap
                          className={`h-4 w-4 transition-colors ${
                            isSelected ? 'text-cyan-500' : 'text-zinc-300 dark:text-zinc-700'
                          }`}
                        />
                      </div>

                      {/* Title & Description */}
                      <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-950 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {vp.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {vp.description}
                      </p>
                    </div>

                    {/* Footer Action Pin */}
                    <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold">
                      <span className={isSelected ? 'text-cyan-600 dark:text-cyan-400' : 'text-zinc-400'}>
                        {isSelected ? 'Core Principle' : 'Learn Impact'}
                      </span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isSelected ? 'text-cyan-500' : 'text-zinc-400'
                        }`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}