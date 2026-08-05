'use client';

import React, { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Send,
  Loader2,
  Calendar,
  Sparkles,
  ShieldCheck,
  Building2,
  Clock,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { submitContact } from '@/actions/contact';
import { toast } from 'sonner';

type FormErrors = Record<string, string[]>;

const serviceOptions = [
  'Cloud Migration',
  'DevOps Engineering',
  'Platform Engineering',
  'SRE & Uptime',
  'AI Infrastructure & LLMOps',
  'Cloud Cost Optimization',
  'Platform Security',
  'Staffing & Talent',
];

const budgetOptions = [
  'Under $25k',
  '$25k – $50k',
  '$50k – $100k',
  '$100k+',
  'Flexible',
];

const timelineOptions = ['Immediate (< 2 weeks)', '1–3 Months', 'Exploring Options'];

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState<string | null>(null);

  // Interactive pill selection state
  const [selectedService, setSelectedService] = useState<string>('Cloud Migration');
  const [selectedBudget, setSelectedBudget] = useState<string>('$25k – $50k');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('1–3 Months');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Inject selected pill values into submission data
    formData.set('service', selectedService);
    formData.set('budget', selectedBudget);
    formData.set('timeline', selectedTimeline);

    setErrors({});
    startTransition(async () => {
      const result = await submitContact(undefined, formData);
      if (result.success) {
        setSuccess(result.message ?? 'Thank you! An architect will reach out within 2 hours.');
        toast.success('Inquiry submitted successfully!');
      } else if (result.errors) {
        setErrors(result.errors);
        toast.error('Please fix the highlighted errors.');
      }
    });
  }

  /* Success Confirmation Screen */
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={springConfig}
        className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8 sm:p-10 text-center shadow-2xl text-white space-y-6"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
          <CheckCircle2 className="h-8 w-8 animate-bounce" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-extrabold tracking-tight">Inquiry Received</h3>
          <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
            {success}
          </p>
        </div>

        {/* Secondary Instant Cal.com Booking Option */}
        <div className="pt-4 border-t border-zinc-800/80 rounded-2xl bg-zinc-900/50 p-6 space-y-4 text-left">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>Want to skip the email wait?</span>
          </div>
          <div>
            <p className="text-sm font-bold text-white">Book an instant 15-minute slot</p>
            <p className="text-xs text-zinc-400">Pick a time directly on our Principal Architect&apos;s calendar.</p>
          </div>
          <a
            href="https://cal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg hover:from-cyan-400 hover:to-blue-500 transition-all"
          >
            <Calendar className="h-4 w-4" />
            <span>Open Interactive Calendar</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          onClick={() => setSuccess(null)}
          className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Submit another message</span>
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 text-left">
      {/* Honeypot Spam Prevention */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {/* Name + Email */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
            Full Name *
          </Label>
          <Input
            id="name"
            name="name"
            placeholder="Jane Doe"
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
          {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name.join(' ')}</p>}
        </div>

        <div>
          <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
            Work Email *
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jane@company.com"
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.join(' ')}</p>}
        </div>
      </div>

      {/* Company + Role */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
            Company *
          </Label>
          <Input
            id="company"
            name="company"
            placeholder="Acme Corp"
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
          {errors.company && <p className="mt-1 text-xs text-red-500 font-medium">{errors.company.join(' ')}</p>}
        </div>

        <div>
          <Label htmlFor="role" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
            Role
          </Label>
          <Input
            id="role"
            name="role"
            placeholder="VP of Engineering / CTO"
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
        </div>
      </div>

      {/* Interactive Service Pill Selection */}
      <div className="space-y-2">
        <Label className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
          Primary Area of Interest *
        </Label>
        <div className="flex flex-wrap gap-2 pt-1">
          {serviceOptions.map((service) => {
            const isActive = selectedService === service;
            return (
              <button
                type="button"
                key={service}
                onClick={() => setSelectedService(service)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-all outline-none ${
                  isActive
                    ? 'text-white shadow-md'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeContactService"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600"
                    transition={springConfig}
                  />
                )}
                <span className="relative z-10">{service}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Estimated Budget & Timeline Grid */}
      <div className="grid gap-5 sm:grid-cols-2 pt-1">
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
            Estimated Budget
          </Label>
          <div className="flex flex-wrap gap-1.5">
            {budgetOptions.map((b) => (
              <button
                type="button"
                key={b}
                onClick={() => setSelectedBudget(b)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  selectedBudget === b
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold shadow'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
            Desired Timeline
          </Label>
          <div className="flex flex-wrap gap-1.5">
            {timelineOptions.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setSelectedTimeline(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  selectedTimeline === t
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold shadow'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Message Textarea */}
      <div>
        <Label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
          How can our architects help? *
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Describe your architecture goals, current hurdles, or tech stack details..."
          className="mt-2 min-h-[120px] rounded-2xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm leading-relaxed"
        />
        {errors.message && <p className="mt-1 text-xs text-red-500 font-medium">{errors.message.join(' ')}</p>}
      </div>

      {/* Submit Button */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Button
          type="submit"
          disabled={isPending}
          size="lg"
          className="w-full sm:w-auto h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition-all"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Transmitting Inquiry...</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              <span>Send Message to Architects</span>
            </span>
          )}
        </Button>

        <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-cyan-500 shrink-0" />
          <span>Protected under mutual NDA</span>
        </div>
      </div>
    </form>
  );
}