'use client';

import Link from 'next/link';
import {
  Activity,
  Phone,
  Mail,
  MapPin,
  Clock,
  Twitter,
  Linkedin,
  Instagram,
  Facebook,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { navLinks, clinicInfo } from '@/lib/data';
import { Reveal } from '@/components/site/reveal';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Twitter,
  Linkedin,
  Instagram,
  Facebook,
};

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <footer className="relative mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Activity className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-base font-bold tracking-tight text-foreground">
                  Nikita Usov
                </span>
                <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Medical Clinic
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Premium private healthcare delivered with precision and
              compassion. Our physicians, technology, and staff are here to help
              you live well — at every stage of life.
            </p>
            <div className="mt-6 flex gap-3">
              {clinicInfo.social.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={0.05}>
            <h3 className="text-sm font-semibold text-foreground">Explore</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{clinicInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-primary"
                >
                  {clinicInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${clinicInfo.email}`}
                  className="transition-colors hover:text-primary"
                >
                  {clinicInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Mon – Fri: 7:30 — 20:00</span>
              </li>
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.15}>
            <h3 className="text-sm font-semibold text-foreground">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Health insights and clinic updates, delivered monthly. No spam,
              ever.
            </p>
            <form onSubmit={onSubscribe} className="mt-4">
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-full border border-input bg-background px-4 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:brightness-105"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              {submitted && (
                <p className="mt-3 text-sm font-medium text-primary">
                  Thank you — you are subscribed.
                </p>
              )}
            </form>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {clinicInfo.name}. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/" className="transition-colors hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
