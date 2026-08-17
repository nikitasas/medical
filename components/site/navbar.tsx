'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Activity, Phone } from 'lucide-react';
import { navLinks, clinicInfo } from '@/lib/data';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border/70 bg-background/85 backdrop-blur-xl shadow-soft'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 md:h-20">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Nikita Usov Medical Clinic home"
        >
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-500',
              scrolled
                ? 'bg-primary text-primary-foreground'
                : 'bg-primary/10 text-primary'
            )}
          >
            <Activity className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                'font-heading text-base font-bold tracking-tight transition-colors duration-500',
                scrolled ? 'text-foreground' : 'text-foreground'
              )}
            >
              Nikita Usov
            </span>
            <span
              className={cn(
                'text-[0.65rem] font-medium uppercase tracking-[0.18em] transition-colors duration-500',
                scrolled ? 'text-muted-foreground' : 'text-muted-foreground'
              )}
            >
              Medical Clinic
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'text-primary'
                      : 'text-foreground/70 hover:text-foreground'
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-primary"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            {clinicInfo.phone}
          </a>
          <Link
            href="/book"
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow hover:brightness-105"
          >
            Book Appointment
          </Link>
        </div>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-accent md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 top-16 z-40 bg-black/30 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-16 z-50 h-[calc(100vh-4rem)] w-[82%] max-w-sm border-l border-border bg-background p-6 shadow-soft-lg md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const active =
                    pathname === link.href ||
                    (link.href !== '/' && pathname.startsWith(link.href));
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          'block rounded-lg px-4 py-3 text-base font-medium transition-colors',
                          active
                            ? 'bg-accent text-primary'
                            : 'text-foreground/80 hover:bg-accent'
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-6 space-y-3 border-t border-border pt-6">
                <a
                  href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm font-medium text-foreground/70"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {clinicInfo.phone}
                </a>
                <Link
                  href="/book"
                  className="flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
                >
                  Book Appointment
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
