'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { navConfig } from '@/config/nav';
import { cn } from '@/lib/utils';

type MegaColumn = {
  title: string;
  links: { title: string; href: string; description: string }[];
};

function Logo() {
  return (
    <div className="relative flex items-center">
      {/* Light Mode Logo */}
      <Image
        src="/cm-light.png"
        alt="CloudMirai Logo"
        width={220}
        height={56}
        priority
        className="h-11 sm:h-12 w-auto object-contain dark:hidden transition-transform duration-200 hover:scale-105"
      />
      {/* Dark Mode Logo */}
      <Image
        src="/cm-dark.png"
        alt="CloudMirai Logo"
        width={220}
        height={56}
        priority
        className="hidden h-11 sm:h-12 w-auto object-contain dark:block transition-transform duration-200 hover:scale-105"
      />
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeMega, setActiveMega] = React.useState<string | null>(null);
  const [mobileMegaOpen, setMobileMegaOpen] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
    setMobileMegaOpen(null);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent',
        scrolled
          ? 'border-border/40 bg-background/70 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-sm shadow-foreground/[0.01]'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center select-none py-1" aria-label="CloudMirai home">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navConfig.main.map((item) =>
            item.mega ? (
              <div
                key={item.title}
                className="relative"
                onMouseEnter={() => setActiveMega(item.title)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <button
                  className={cn(
                    'flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    activeMega === item.title ? 'text-foreground' : 'text-foreground/70 hover:text-foreground'
                  )}
                  aria-expanded={activeMega === item.title}
                  aria-haspopup="true"
                >
                  {item.title}
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 transition-transform duration-200 text-muted-foreground/80',
                      activeMega === item.title && 'rotate-180 text-foreground'
                    )}
                  />
                </button>

                <AnimatePresence>
                  {activeMega === item.title && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.12, ease: 'easeOut' }}
                      className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-2"
                    >
                      <div className="overflow-hidden rounded-xl border border-border/80 bg-popover p-6 shadow-xl shadow-foreground/[0.03]">
                        <div className="grid grid-cols-3 gap-6">
                          {(item.mega as MegaColumn[]).map((col) => (
                            <div key={col.title} className="space-y-3">
                              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/70">
                                {col.title}
                              </p>
                              <ul className="space-y-1">
                                {col.links.map((link) => (
                                  <li key={link.title}>
                                    <Link
                                      href={link.href}
                                      className="group block rounded-lg p-2.5 transition-all hover:bg-muted/80"
                                    >
                                      <span className="flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                        {link.title}
                                        <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 text-primary" />
                                      </span>
                                      <span className="mt-0.5 block text-xs line-clamp-2 leading-relaxed text-muted-foreground group-hover:text-muted-foreground/90">
                                        {link.description}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.title}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  pathname === item.href ? 'text-foreground font-semibold' : 'text-foreground/70 hover:text-foreground'
                )}
              >
                {item.title}
              </Link>
            )
          )}
        </nav>

        {/* Global Configuration Controls */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex shadow-sm font-medium">
            <Link href={navConfig.cta.href}>{navConfig.cta.title}</Link>
          </Button>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted lg:hidden focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close main navigation menu' : 'Open main navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-border bg-background lg:hidden shadow-inner"
          >
            <nav className="mx-auto max-w-7xl space-y-1.5 px-4 py-4 sm:px-6">
              {navConfig.main.map((item) =>
                item.mega ? (
                  <div key={item.title} className="w-full">
                    <button
                      onClick={() => setMobileMegaOpen(mobileMegaOpen === item.title ? null : item.title)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200 text-muted-foreground',
                          mobileMegaOpen === item.title && 'rotate-180'
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileMegaOpen === item.title && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.15 }}
                          className="overflow-hidden pl-4 border-l border-border/60 ml-3 my-1 space-y-3"
                        >
                          {(item.mega as MegaColumn[]).map((col) => (
                            <div key={col.title} className="pt-2">
                              <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60 mb-1">
                                {col.title}
                              </p>
                              {col.links.map((link) => (
                                <Link
                                  key={link.title}
                                  href={link.href}
                                  className="block rounded-md px-2 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-muted/50"
                                >
                                  <div className="font-medium text-foreground/90">{link.title}</div>
                                  <div className="text-xs text-muted-foreground font-normal line-clamp-1">
                                    {link.description}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={cn(
                      'block rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                      pathname === item.href ? 'bg-muted text-foreground font-semibold' : 'text-foreground/80 hover:bg-muted'
                    )}
                  >
                    {item.title}
                  </Link>
                )
              )}

              {/* Mobile CTA Button */}
              <div className="pt-2 sm:hidden">
                <Button asChild className="w-full justify-center">
                  <Link href={navConfig.cta.href}>{navConfig.cta.title}</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}