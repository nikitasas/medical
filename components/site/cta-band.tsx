'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { clinicInfo } from '@/lib/data';
import { Reveal } from '@/components/site/reveal';

export function CtaBand() {
  return (
    <Reveal className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center shadow-soft-lg sm:px-12 md:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-2xl">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
          Your health deserves a higher standard of care
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80">
          Book a consultation with one of our specialists today and experience
          healthcare designed around you.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/book"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary-foreground px-7 text-sm font-semibold text-primary transition-all hover:shadow-soft-lg"
          >
            Book an Appointment
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-primary-foreground/40 px-7 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10"
          >
            <Phone className="h-4 w-4" />
            {clinicInfo.phone}
          </a>
        </div>
      </div>
    </Reveal>
  );
}
