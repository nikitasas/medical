'use client';

import { motion } from 'framer-motion';
import { Cpu, CheckCircle2, Building2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { equipment } from '@/lib/data';
import { PageHero } from '@/components/site/page-hero';
import { Reveal, Stagger, staggerItem } from '@/components/site/reveal';
import { CtaBand } from '@/components/site/cta-band';

export default function EquipmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Medical technology"
        title="Precision instruments, trusted results"
        description="Our diagnostic equipment is chosen for clinical accuracy and patient comfort, and maintained to the highest international standards."
        image="https://images.pexels.com/photos/7089013/pexels-photo-7089013.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <div className="space-y-16">
          {equipment.map((eq, i) => (
            <motion.article
              key={eq.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={
                'grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ' +
                (i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : '')
              }
            >
              <div className="relative overflow-hidden rounded-3xl border border-border shadow-soft-lg">
                
                <img
                  src={eq.image}
                  alt={eq.name}
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-primary backdrop-blur">
                  <Building2 className="h-3.5 w-3.5" />
                  {eq.manufacturer}
                </span>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  <Cpu className="h-3.5 w-3.5" />
                  Equipment {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {eq.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {eq.description}
                </p>

                <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Medical purpose
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {eq.purpose}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Key features
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {eq.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-foreground/80"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/book"
                  className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:shadow-glow"
                >
                  Book a scan
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <CtaBand />
      </section>
    </>
  );
}
