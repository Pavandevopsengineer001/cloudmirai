'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, X, Layers } from 'lucide-react';
import { techStack } from '@/config/site';

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };

const categories = [
  'All',
  'Cloud',
  'Orchestration',
  'Containers',
  'IaC',
  'CI/CD',
  'GitOps',
  'Observability',
  'Platform',
  'AI/ML',
] as const;

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Derived filtered technologies based on category + search query
  const filteredTech = useMemo(() => {
    return techStack.filter((tech) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        tech.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSearch =
        tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tech.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Background radial accent visual */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] bg-gradient-to-tr from-cyan-500/10 via-blue-500/5 to-purple-500/10 blur-3xl rounded-full opacity-60 dark:opacity-30" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 backdrop-blur shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-cyan-500 animate-pulse" />
            <span>TECHNOLOGY EXPERTISE</span>
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl leading-tight">
            Deep expertise across the{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
              modern cloud stack
            </span>
          </h2>

          <p className="text-pretty text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            We work with the tools and platforms your teams already use — and the ones they will use next.
          </p>
        </div>

        {/* Interactive Controls Bar (Filter Tabs + Search) */}
        <div className="mt-12 flex flex-col items-center gap-6">
          
          {/* Category Filter Pills */}
          <div className="flex w-full max-w-4xl flex-wrap items-center justify-center gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryBg"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md"
                      transition={springConfig}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full max-w-md">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools (e.g. Kubernetes, AWS, Terraform)..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/80 py-2.5 pl-10 pr-9 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-cyan-500 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Live Counter Badge */}
        <div className="mt-6 text-center">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Showing <strong className="text-zinc-900 dark:text-zinc-100">{filteredTech.length}</strong> technologies
          </span>
        </div>

        {/* Tech Badges Grid */}
        <motion.div
          layout
          className="mt-8 flex flex-wrap justify-center gap-3 min-h-[160px] items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredTech.length > 0 ? (
              filteredTech.map((tech) => (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  whileHover={{ y: -3, scale: 1.04 }}
                  transition={springConfig}
                  className="group relative inline-flex items-center rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-4 py-2.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200 shadow-sm backdrop-blur transition-colors hover:border-cyan-500/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/90 hover:shadow-md cursor-default"
                >
                  <span>{tech.name}</span>
                  <span className="ml-2.5 rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                    {tech.category}
                  </span>
                </motion.div>
              ))
            ) : (
              /* Empty Search / Filter State */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="rounded-full bg-zinc-100 dark:bg-zinc-900 p-3 text-zinc-400 mb-3">
                  <Layers className="h-6 w-6" />
                </div>
                <p className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                  No matching technologies found
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Try adjusting your search query or selecting a different category filter.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}