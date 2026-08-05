'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, Cpu, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { services } from '@/config/site';

export function ServicesClient() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredServices =
    activeTab === 'all'
      ? services
      : services.filter((s) => s.id === activeTab || s.title.toLowerCase().includes(activeTab));

  const scrollToService = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Shortcut Pill Navigation */}
        <div className="sticky top-20 z-30 -mx-4 mb-16 bg-background/80 px-4 py-4 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:border-zinc-200 dark:sm:border-zinc-800 sm:px-6 shadow-sm">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => {
                setActiveTab('all');
                window.scrollTo({ top: 400, behavior: 'smooth' });
              }}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              All Capabilities ({services.length})
            </button>

            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => scrollToService(service.id)}
                className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === service.id
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-md font-bold'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>
        </div>

        {/* Services List Grid */}
        <div className="space-y-24 sm:space-y-32">
          {filteredServices.map((service, idx) => {
            const Icon = service.icon;
            const reversed = idx % 2 === 1;

            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`grid scroll-mt-32 gap-10 lg:grid-cols-12 lg:items-center ${
                  reversed ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Info Column */}
                <div className="lg:col-span-6 space-y-6 text-left">
                  <div className="flex items-center gap-3">
                    {Icon && (
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-500 shadow-sm">
                        <Icon className="h-6 w-6" />
                      </div>
                    )}
                    <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
                      0{idx + 1} / Service Module
                    </span>
                  </div>

                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl text-zinc-900 dark:text-zinc-100">
                    {service.title}
                  </h2>

                  <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
                      Core Scope & Capabilities
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                          <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-500">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-500 hover:text-cyan-400 transition-colors group"
                    >
                      <span>Consult on {service.title}</span>
                      <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Card Column */}
                <div className="lg:col-span-6">
                  <div className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-900/90 dark:via-zinc-950 dark:to-black p-8 shadow-xl transition-all hover:border-cyan-500/30">
                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

                    <div className="relative z-10 space-y-6 text-left">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                          <Cpu className="h-4 w-4 text-cyan-500" />
                          <span>Technology Stack & Ecosystem</span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 shadow-sm hover:border-cyan-500/40 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {service.blurb && (
                        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 dark:bg-cyan-950/20 p-5 space-y-2">
                          <div className="flex items-center gap-2 text-xs font-bold text-cyan-500 uppercase tracking-wider">
                            <Sparkles className="h-4 w-4" />
                            <span>Business Impact Deliverable</span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                            {service.blurb}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}