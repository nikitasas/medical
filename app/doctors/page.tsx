'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, GraduationCap, BadgeCheck, Languages, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { doctors } from '@/lib/data';
import { PageHero } from '@/components/site/page-hero';
import { DoctorCard } from '@/components/site/doctor-card';
import { Stagger, Reveal } from '@/components/site/reveal';
import { CtaBand } from '@/components/site/cta-band';

const specialties = Array.from(new Set(doctors.map((d) => d.specialty))).sort();
const experienceFilters = [
  { label: 'All experience', value: 'all' },
  { label: '10+ years', value: '10' },
  { label: '15+ years', value: '15' },
  { label: '20+ years', value: '20' },
];

export default function DoctorsPage() {
  const [specialty, setSpecialty] = useState('All');
  const [experience, setExperience] = useState('all');

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchSpecialty = specialty === 'All' || d.specialty === specialty;
      const matchExperience =
        experience === 'all' || d.experience >= parseInt(experience, 10);
      return matchSpecialty && matchExperience;
    });
  }, [specialty, experience]);

  return (
    <>
      <PageHero
        eyebrow="Our physicians"
        title="Specialists devoted to your care"
        description="Meet the experienced physicians who make Nikita Usov Medical Clinic a trusted name in private healthcare."
        image="https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        {/* Filters */}
        <Reveal className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Filter className="h-4 w-4 text-primary" />
              Specialty
            </span>
            <div className="flex flex-wrap gap-2">
              {['All', ...specialties].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpecialty(s)}
                  className={
                    'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ' +
                    (specialty === s
                      ? 'bg-primary text-primary-foreground shadow-soft'
                      : 'border border-border bg-background text-foreground/70 hover:border-primary/40 hover:text-primary')
                  }
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="text-sm font-semibold text-foreground">Experience</span>
            <div className="flex flex-wrap gap-2">
              {experienceFilters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setExperience(f.value)}
                  className={
                    'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ' +
                    (experience === f.value
                      ? 'bg-primary text-primary-foreground shadow-soft'
                      : 'border border-border bg-background text-foreground/70 hover:border-primary/40 hover:text-primary')
                  }
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
          <p>
            Showing <span className="font-semibold text-foreground">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'physician' : 'physicians'}
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <Stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </Stagger>
        ) : (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-secondary/30 py-20 text-center">
            <p className="text-base font-semibold text-foreground">
              No physicians match those filters
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try widening your search to see more specialists.
            </p>
            <button
              onClick={() => {
                setSpecialty('All');
                setExperience('all');
              }}
              className="mt-5 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Reset filters
            </button>
          </div>
        )}

        <div className="mt-24 space-y-12">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Full physician profiles
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              A closer look at each specialist — their education, credentials,
              languages, and approach to care.
            </p>
          </Reveal>

          <div className="space-y-8">
            {doctors.map((doctor, i) => (
              <motion.article
                key={doctor.id}
                id={doctor.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={
                  'grid items-center gap-8 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-12 ' +
                  (i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : '')
                }
              >
                <div className="lg:col-span-4">
                  <div className="relative overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {doctor.specialty}
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-foreground">
                    {doctor.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {doctor.bio}
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                        <GraduationCap className="h-4 w-4 text-primary" />
                        Education
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        {doctor.education.map((e) => (
                          <li key={e}>{e}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                        <BadgeCheck className="h-4 w-4 text-primary" />
                        Certifications
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        {doctor.certifications.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                        <Languages className="h-4 w-4 text-primary" />
                        Languages
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {doctor.languages.join(', ')}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                        <Calendar className="h-4 w-4 text-primary" />
                        Experience
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {doctor.experience} years in practice
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/book?doctor=${doctor.id}`}
                    className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:shadow-glow"
                  >
                    <Calendar className="h-4 w-4" />
                    Book an appointment
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <CtaBand />
      </section>
    </>
  );
}
