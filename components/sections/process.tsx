'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';
import { processSteps } from '@/config/site';

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };

export function Process() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="relative overflow-hidden border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/60 py-20 lg:py-28 transition-colors duration-300">
      
      {/* Background Decorative Radial Gradient */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[1000px] bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-indigo-500/10 blur-3xl rounded-full opacity-60 dark:opacity-30" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 backdrop-blur shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-cyan-500 animate-pulse" />
            <span>HOW WE WORK</span>
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl leading-tight">
            The CloudMirai transformation{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
              process
            </span>
          </h2>

          <p className="text-pretty text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            A proven, four-phase methodology that de-risks every cloud journey from initial audit to 24/7 SLA execution.
          </p>
        </div>

        {/* Desktop Step Stepper Navigation Line */}
        <div className="relative mt-16 hidden lg:block">
          <div className="absolute top-6 left-[10%] right-[10%] h-0.5 bg-zinc-200 dark:bg-zinc-800" />
          
          {/* Animated Laser Beam Progress Line */}
          <motion.div
            className="absolute top-6 left-[10%] h-0.5 bg-gradient-to-r from-cyan-500 to-indigo-500"
            initial={{ width: '0%' }}
            animate={{ width: `${(activeStep / (processSteps.length - 1)) * 80}%` }}
            transition={springConfig}
          />

          <div className="relative z-10 flex justify-between px-12">
            {processSteps.map((step, index) => {
              const isActive = activeStep === index;
              const isPassed = activeStep > index;

              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStep(index)}
                  className="group flex flex-col items-center focus:outline-none"
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    transition={springConfig}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-bold shadow-md transition-all duration-300 ${
                      isActive
                        ? 'border-cyan-500 bg-cyan-500 text-white ring-4 ring-cyan-500/20'
                        : isPassed
                        ? 'border-cyan-500/80 bg-zinc-900 text-cyan-400'
                        : 'border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {isPassed ? <CheckCircle2 className="h-5 w-5 text-cyan-400" /> : step.step}
                  </motion.div>
                  <span
                    className={`mt-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-cyan-600 dark:text-cyan-400'
                        : 'text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200'
                    }`}
                  >
                    Phase 0{step.step}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Process Cards Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => {
            const isActive = activeStep === i;

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onClick={() => setActiveStep(i)}
                className="cursor-pointer"
              >
                <CardItem
                  step={step}
                  index={i}
                  isActive={isActive}
                  isLast={i === processSteps.length - 1}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Active Phase Detailed Breakdown Panel */}
        <div className="mt-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 p-6 sm:p-8 backdrop-blur shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
                    Phase 0{processSteps[activeStep].step} Focus
                  </span>
                  <span className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <Clock className="h-3.5 w-3.5" />
                    Standard SLA Delivery
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-950 dark:text-white">
                  {processSteps[activeStep].title}
                </h3>
                
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {processSteps[activeStep].description}
                </p>
              </div>

              {/* Action Button & Phase Highlights */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                <div className="flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 px-4 py-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  <ShieldCheck className="h-4 w-4 text-cyan-500 shrink-0" />
                  <span>Zero-downtime execution guarantee</span>
                </div>

                <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 dark:bg-white px-5 py-2.5 text-xs font-bold text-white dark:text-zinc-950 shadow-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                  <span>Start Phase 0{processSteps[activeStep].step}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// Sub-component for individual card item
function CardItem({
  step,
  index,
  isActive,
  isLast,
}: {
  step: (typeof processSteps)[number];
  index: number;
  isActive: boolean;
  isLast: boolean;
}) {
  return (
    <div
      className={`relative h-full rounded-2xl border p-6 transition-all duration-300 flex flex-col justify-between ${
        isActive
          ? 'border-cyan-500 bg-white dark:bg-zinc-900 shadow-xl ring-2 ring-cyan-500/20 scale-[1.02]'
          : 'border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-zinc-900'
      }`}
    >
      <div>
        {/* Step Header */}
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold shadow-sm transition-colors ${
              isActive
                ? 'bg-cyan-500 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
            }`}
          >
            0{step.step}
          </span>

          {!isLast && (
            <Zap className={`h-4 w-4 ${isActive ? 'text-cyan-500 animate-pulse' : 'text-zinc-300 dark:text-zinc-700'}`} />
          )}
        </div>

        <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
          {step.title}
        </h3>

        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
          {step.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold">
        <span className={isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-zinc-400'}>
          {isActive ? 'Active Phase' : 'Select Phase'}
        </span>
        <ArrowRight className={`h-3.5 w-3.5 transition-transform ${isActive ? 'translate-x-1 text-cyan-500' : 'text-zinc-400'}`} />
      </div>
    </div>
  );
}