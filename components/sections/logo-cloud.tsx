'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award } from 'lucide-react';
import { partners } from '@/config/site';

// Explicit type definition for partners to satisfy TypeScript compiler
export interface Partner {
  name: string;
  logo?: string;
  tier?: string;
  description?: string;
}

export function LogoCloud() {
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);

  // Cast imported partners to ensure TypeScript recognizes optional fields like logo
  const partnerList = partners as Partner[];

  // Duplicate list to create a seamless infinite marquee loop
  const marqueePartners = [...partnerList, ...partnerList];

  return (
    <section className="relative overflow-hidden py-14 bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Edge Gradient Mask Overlays for Smooth Fading */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 sm:w-32 bg-gradient-to-r from-white dark:from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 sm:w-32 bg-gradient-to-l from-white dark:from-zinc-950 to-transparent" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center space-y-2 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-400 shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-500" />
            <span>ENTERPRISE ECOSYSTEM</span>
          </div>
          <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">
            Trusted by teams building on the platforms we know best
          </p>
        </div>

        {/* Infinite Marquee Track Container */}
        <div className="relative mt-10 overflow-hidden py-4">
          <motion.div
            className="flex w-max items-center gap-8 sm:gap-12"
            animate={{
              x: ['0%', '-50%'],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 25,
                ease: 'linear',
              },
            }}
            // Pause animation on hover for user interaction
            whileHover={{ animationPlayState: 'paused' }}
          >
            {marqueePartners.map((partner, index) => {
              const uniqueKey = `${partner.name}-${index}`;
              const isHovered = hoveredPartner === uniqueKey;

              return (
                <div
                  key={uniqueKey}
                  onMouseEnter={() => setHoveredPartner(uniqueKey)}
                  onMouseLeave={() => setHoveredPartner(null)}
                  className="relative group cursor-pointer"
                >
                  {/* Partner Card Pill */}
                  <motion.div
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className={`relative flex items-center gap-2.5 rounded-2xl border px-5 py-3 text-sm font-bold transition-all duration-300 backdrop-blur ${
                      isHovered
                        ? 'border-cyan-500/50 bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-lg shadow-cyan-500/10'
                        : 'border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 text-zinc-500 dark:text-zinc-400 grayscale hover:grayscale-0'
                    }`}
                  >
                    {/* Optional Partner Logo/Icon placeholder or rendering */}
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="h-5 w-auto object-contain transition-opacity group-hover:opacity-100"
                      />
                    ) : (
                      <Award className={`h-4 w-4 transition-colors ${isHovered ? 'text-cyan-500' : 'text-zinc-400'}`} />
                    )}

                    <span>{partner.name}</span>

                    {/* Tier/Status Badge if available in config */}
                    {partner.tier && (
                      <span className="rounded-md bg-zinc-200 dark:bg-zinc-800 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:text-zinc-300">
                        {partner.tier}
                      </span>
                    )}
                  </motion.div>

                  {/* Interactive Micro Tooltip on Hover */}
                  {partner.description && isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-md bg-zinc-900 dark:bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-white dark:text-zinc-900 shadow-md pointer-events-none"
                    >
                      {partner.description}
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-zinc-900 dark:bg-zinc-100" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}