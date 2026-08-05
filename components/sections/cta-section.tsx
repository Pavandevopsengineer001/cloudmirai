'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Calendar,
  Layers,
  Cpu,
  Lock,
  DollarSign,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };

// Interactive consultation topics
const consultationTopics = [
  { id: 'aws', label: 'Cloud & AWS Migration', icon: Cpu },
  { id: 'finops', label: 'FinOps & Cost Reduction', icon: DollarSign },
  { id: 'security', label: 'Zero Trust & SOC 2', icon: Lock },
  { id: 'k8s', label: 'Kubernetes & CI/CD', icon: Layers },
];

export function CTASection() {
  const [selectedTopic, setSelectedTopic] = useState('aws');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-28 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          onMouseMove={handleMouseMove}
          className="group relative overflow-hidden rounded-3xl border border-zinc-200/90 dark:border-zinc-800/90 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950 dark:from-zinc-900 dark:via-zinc-950 dark:to-black px-6 py-16 sm:px-16 lg:py-20 text-center shadow-2xl text-white"
        >
          {/* Interactive Dynamic Cursor Spotlight Glow */}
          <div
            className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.18), transparent 80%)`,
            }}
          />

          {/* Background Ambient Static Gradients */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-indigo-500/15 blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-3xl space-y-6">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span>1-ON-1 ARCHITECTURE REVIEW</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
              Ready to engineer a more resilient,{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                cost-efficient cloud?
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mx-auto max-w-xl text-base sm:text-lg text-zinc-300/90 leading-relaxed">
              Book a complimentary 30-minute architecture deep-dive with a Principal Cloud Architect. Zero sales pressure — just pure engineering clarity.
            </p>

            {/* Interactive Scope Selection Chips */}
            <div className="pt-2 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Select your primary focus area:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {consultationTopics.map((topic) => {
                  const Icon = topic.icon;
                  const isActive = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 outline-none ${
                        isActive
                          ? 'text-white shadow-md'
                          : 'text-zinc-400 hover:text-zinc-200 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-800'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeCtaTopic"
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600"
                          transition={springConfig}
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{topic.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group relative h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition-all duration-200 active:scale-[0.98]"
              >
                <Link href={`/contact?topic=${selectedTopic}`}>
                  <Calendar className="mr-2 h-4 w-4 text-cyan-200" />
                  <span>Book 30-Min Architecture Session</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-xl border-zinc-700/80 bg-zinc-900/60 px-6 text-sm font-bold text-zinc-200 hover:bg-zinc-800 hover:text-white hover:border-zinc-600 backdrop-blur transition-all duration-200"
              >
                <Link href="/services">View Engineering Services</Link>
              </Button>
            </div>

            {/* Enterprise Trust Signals Footer */}
            <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Strict NDA Protected</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>30-Minute Instant Booking</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Direct Principal Architect Access</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}