'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Linkedin, Twitter, Github, Mail, MapPin, Phone, ArrowRight, Check, Loader2 } from 'lucide-react';
import { navConfig, siteConfig } from '@/config/nav';

const serviceLinks = [
  { title: 'Cloud Migration', href: '/services#cloud-migration' },
  { title: 'DevOps Engineering', href: '/services#devops' },
  { title: 'Platform Engineering', href: '/services#platform-engineering' },
  { title: 'SRE', href: '/services#sre' },
  { title: 'AI Infrastructure', href: '/services#ai-infrastructure' },
  { title: 'Managed Services', href: '/services#managed-services' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.08,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function FooterLogo() {
  return (
    <Link href="/" className="inline-block select-none" aria-label="CloudMirai home">
      <div className="relative flex items-center">
        {/* Light Mode Logo: Uses cm-dark.png (dark graphics for light background) */}
        <Image
          src="/cm-light.png"
          alt="CloudMirai Logo"
          width={220}
          height={56}
          priority
          className="h-11 sm:h-12 w-auto object-contain dark:hidden transition-transform duration-200 hover:scale-105"
        />
        {/* Dark Mode Logo: Uses cm-light.png (light graphics for dark background) */}
        <Image
          src="/cm-dark.png"
          alt="CloudMirai Logo"
          width={220}
          height={56}
          priority
          className="hidden h-11 sm:h-12 w-auto object-contain dark:block transition-transform duration-200 hover:scale-105"
        />
      </div>
    </Link>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-950/80 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
        className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand Info */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <FooterLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {siteConfig.tagline}. A premium cloud engineering, DevOps, AI, SRE, and staffing
              partner for enterprises.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{siteConfig.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-zinc-800 dark:text-zinc-200 hover:text-primary dark:hover:text-primary transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>{siteConfig.phone}</span>
              </p>
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div variants={itemVariants}>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-950 dark:text-zinc-100">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navConfig.main.map((item) => {
                const targetHref = item.href || (item.mega && item.mega[0]?.links[0]?.href) || '/';
                return (
                  <li key={item.title}>
                    <motion.div whileHover={{ x: 3 }} transition={{ type: 'spring', stiffness: 400 }}>
                      <Link
                        href={targetHref}
                        className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                      >
                        {item.title}
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Service Links */}
          <motion.div variants={itemVariants}>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-950 dark:text-zinc-100">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((s) => (
                <li key={s.title}>
                  <motion.div whileHover={{ x: 3 }} transition={{ type: 'spring', stiffness: 400 }}>
                    <Link
                      href={s.href}
                      className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                    >
                      {s.title}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter Form */}
          <motion.div variants={itemVariants}>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-950 dark:text-zinc-100">
              Newsletter
            </p>
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Cloud, DevOps, and AI insights — monthly, zero spam.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                aria-label="Email address"
                className="h-9 w-full rounded-md border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-sm transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-zinc-900 text-white dark:bg-primary dark:text-primary-foreground hover:bg-zinc-800 dark:hover:bg-primary/90 transition-all disabled:opacity-50 shadow-sm"
                aria-label="Subscribe"
              >
                {status === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : status === 'success' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </motion.button>
            </form>

            {/* Social Icons */}
            <div className="mt-6 flex gap-4">
              {siteConfig.social.linkedin && (
                <motion.a
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </motion.a>
              )}
              {siteConfig.social.twitter && (
                <motion.a
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={siteConfig.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </motion.a>
              )}
              {siteConfig.social.github && (
                <motion.a
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <Github className="h-5 w-5" />
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Legal & Dynamic Year */}
        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800/80 pt-8 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row"
        >
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName || 'Cloud Mirai Technologies'}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}