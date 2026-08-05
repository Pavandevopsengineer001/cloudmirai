'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Cpu,
  Boxes,
  Activity,
  Play,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuroraBackground } from '@/components/sections/aurora-background';
import { AnimatedCounter } from '@/components/sections/animated-counter';
import { stats } from '@/config/site';

const springConfig = { type: 'spring' as const, stiffness: 300, damping: 25 };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springConfig,
  },
};

// Interactive Architecture Code Snippets for Technical CTOs / SREs
const codeTabs = [
  {
    id: 'terraform',
    label: 'Terraform IaC',
    icon: Boxes,
    code: `module "cloudmirai_aws_cluster" {
  source             = "cloudmirai/aws/eks"
  version            = "v4.12.0"
  cluster_name       = "prod-us-east-1"
  enable_zero_trust = true
  auto_scaling_nodes = { min = 3, max = 50 }
  finops_cost_budget = 45000 # USD/mo max
}`,
  },
  {
    id: 'k8s',
    label: 'Kubernetes HPA',
    icon: Cpu,
    code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: platform-api-scaler
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: platform-api
  minReplicas: 5
  maxReplicas: 100
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 65`,
  },
  {
    id: 'sre',
    label: 'SRE Observability',
    icon: Activity,
    code: `service_level_objectives:
  - name: API_Latency_P99
    target: "99.95%"
    window: "28d"
    alerting:
      pagerduty_channel: "#sre-critical"
      burn_rate_threshold: "2% in 1 hour"`,
  },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState('terraform');
  const [copied, setCopied] = useState(false);

  const activeCode = codeTabs.find((t) => t.id === activeTab)?.code || '';

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden bg-white dark:bg-zinc-950 transition-colors duration-300">
      <AuroraBackground />

      <div className="container relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          {/* Tagline Badge */}
          <motion.div variants={fadeInUp} className="inline-block">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-500/20 px-4 py-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 backdrop-blur shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-500 animate-pulse" />
              <span>Cloud · DevOps · AI Platform · SRE · FinOps</span>
            </span>
          </motion.div>

          {/* Hero Heading */}
          <motion.h1
            variants={fadeInUp}
            className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl leading-[1.12]"
          >
            Engineering the Future of{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
              Cloud, AI & Platform Reliability
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-zinc-600 dark:text-zinc-400 sm:text-xl leading-relaxed"
          >
            We migrate, modernize, and operate mission-critical infrastructure for enterprise engineering teams — so you can ship faster, maintain 99.99% uptime, and slash cloud spend.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={springConfig}
              className="w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                className="group w-full h-12 px-7 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition-all"
              >
                <Link href="/contact" className="flex items-center justify-center">
                  <span>Talk to a Principal Architect</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={springConfig}
              className="w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full h-12 px-7 rounded-xl border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-semibold backdrop-blur shadow-sm transition-all"
              >
                <Link href="/services">Explore Engineering Services</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Quick Trust Badges */}
          <motion.div
            variants={fadeInUp}
            className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500 dark:text-zinc-400 font-medium"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-cyan-500" />
              <span>AWS & Azure Gold Partners</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan-500" />
              <span>SOC 2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Terminal className="h-4 w-4 text-cyan-500" />
              <span>Zero Vendor Lock-in</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Interactive Interactive Architecture Code Terminal Component */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto mt-12 max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900/95 shadow-2xl overflow-hidden text-left"
        >
          {/* Terminal Top Window Bar */}
          <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-zinc-400 flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                cloudmirai-config.hcl
              </span>
            </div>

            {/* Code Selector Tabs */}
            <div className="hidden sm:flex items-center gap-1 bg-zinc-900 rounded-lg p-1 border border-zinc-800">
              {codeTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-zinc-800 text-cyan-300 font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-cyan-400" />
                  <span className="text-cyan-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Tab Selector */}
          <div className="sm:hidden flex border-b border-zinc-800 bg-zinc-950 px-2 py-2 gap-1 overflow-x-auto">
            {codeTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 text-xs rounded-md whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold'
                    : 'text-zinc-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Code Viewer Body */}
          <div className="p-5 font-mono text-xs sm:text-sm text-zinc-200 leading-relaxed overflow-x-auto bg-zinc-950/70">
            <AnimatePresence mode="wait">
              <motion.pre
                key={activeTab}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
              >
                <code>{activeCode}</code>
              </motion.pre>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Key Metrics Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-800/80 lg:grid-cols-4 shadow-sm"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-zinc-950 p-6 text-center transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50"
            >
              <p className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}