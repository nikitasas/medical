'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Award,
  HeartHandshake,
  Clock4,
  Star,
  Quote,
  Activity,
  Microscope,
  Stethoscope,
  Brain,
  Bone,
  Baby,
  Sparkles,
  ScanLine,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { services, doctors, testimonials, stats, equipment } from '@/lib/data';
import { SectionHeading } from '@/components/site/section-heading';
import { Reveal, Stagger, staggerItem } from '@/components/site/reveal';
import { Counter } from '@/components/site/counter';
import { DoctorCard } from '@/components/site/doctor-card';
import { CtaBand } from '@/components/site/cta-band';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  HeartPulse: Activity,
  Brain,
  Bone,
  Sparkles,
  Baby,
  ScanLine,
  Stethoscope,
  Microscope,
};

const whyChoose = [
  {
    icon: Award,
    title: 'Internationally accredited',
    description:
      'Our clinic holds accreditations from leading European and global healthcare bodies, audited annually for clinical excellence.',
  },
  {
    icon: ShieldCheck,
    title: 'Patient safety first',
    description:
      'Every protocol — from sterilization to medication management — is built around your safety, with continuous monitoring and review.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalized care',
    description:
      'No two patients are alike. Your physician builds a care plan around your history, goals, and lifestyle, not a template.',
  },
  {
    icon: Clock4,
    title: 'Respect for your time',
    description:
      'Punctual appointments, streamlined check-in, and rapid results reporting mean less waiting and more living.',
  },
];

export default function Home() {
  const reduce = useReducedMotion();
  const featuredDoctors = doctors.slice(0, 4);
  const featuredEquipment = equipment.slice(0, 3);

  return (
    <>
      
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0">
          
          <img
            src="https://images.pexels.com/photos/7789601/pexels-photo-7789601.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
            alt="Modern medical examination room"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Premium private healthcare
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]"
            >
              Exceptional medicine, delivered with genuine care.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              At Nikita Usov Medical Clinic, world-class physicians, advanced
              diagnostics, and a calm, considered environment come together to
              give you healthcare the way it should be.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/book"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow hover:brightness-105"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/doctors"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background/70 px-7 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-primary/40 hover:text-primary"
              >
                Meet Our Doctors
              </Link>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border/70 pt-8"
            >
              {stats.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <dt className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </dt>
                  <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground md:flex"
        >
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em]">
            Scroll
          </span>
          <span className="flex h-9 w-5 justify-center rounded-full border border-border pt-1.5">
            <motion.span
              animate={reduce ? {} : { y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-primary"
            />
          </span>
        </motion.div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-28">
        <SectionHeading
          eyebrow="Our services"
          title="Comprehensive care across every specialty"
          description="From preventive check-ups to advanced diagnostics and treatment, our specialists work together to keep you healthy at every stage of life."
        />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Activity;
            return (
              <motion.div
                key={service.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-soft transition-shadow hover:shadow-soft-lg"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition-opacity group-hover:opacity-100" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </Stagger>
      </section>

      {/* Why choose us */}
      <section className="relative overflow-hidden bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Why choose us"
                title="A clinic built around your wellbeing"
                description="We pair clinical excellence with genuine human warmth, so every visit feels reassuring rather than routine."
              />
              <Stagger className="mt-10 grid gap-6 sm:grid-cols-2">
                {whyChoose.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={staggerItem}
                    className="flex flex-col gap-3"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </Stagger>
            </div>

            <Reveal delay={0.1} className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-soft-lg">
                
                <img
                  src="https://images.pexels.com/photos/8313224/pexels-photo-8313224.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200"
                  alt="Doctor with patient"
                  className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-border bg-card p-5 shadow-soft-lg sm:block"
              >
                <p className="text-3xl font-bold text-primary">
                  <Counter value={99} suffix="%" />
                </p>
                <p className="mt-1 max-w-[10rem] text-xs text-muted-foreground">
                  of our patients would recommend us to family and friends.
                </p>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-24">
        <Reveal className="overflow-hidden rounded-3xl border border-border bg-foreground px-6 py-14 text-center shadow-soft-lg sm:px-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center"
              >
                <p className="font-heading text-4xl font-bold text-background sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium uppercase tracking-wider text-background/60">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-28">
        <SectionHeading
          eyebrow="Patient stories"
          title="Trusted by the people we care for"
          description="The words of our patients are the measure of our work. Here is what a few of them have to say."
        />
        <Stagger className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft transition-shadow hover:shadow-soft-lg"
            >
              <Quote className="h-8 w-8 text-primary/30" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">
                {t.quote}
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <figcaption className="text-sm font-semibold text-foreground">
                    {t.name}
                  </figcaption>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
            </motion.figure>
          ))}
        </Stagger>
      </section>

      
      <section className="relative overflow-hidden bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our physicians"
              title="Meet a few of our specialists"
              description="Experienced, approachable, and devoted to your care — our doctors are at the heart of everything we do."
            />
            <Link
              href="/doctors"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              View all doctors
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </Stagger>
        </div>
      </section>

      
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-28">
        <SectionHeading
          eyebrow="Medical technology"
          title="Diagnostics powered by precision"
          description="We invest in the most advanced, clinically proven equipment so our physicians can diagnose with confidence and treat with precision."
        />
        <Stagger className="mt-14 grid gap-6 lg:grid-cols-3">
          {featuredEquipment.map((eq) => (
            <motion.div
              key={eq.name}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-soft-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                
                <img
                  src={eq.image}
                  alt={eq.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
                  {eq.manufacturer}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {eq.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {eq.description}
                </p>
                <Link
                  href="/equipment"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Explore equipment
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </section>

      
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal className="grid gap-8 rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">
              Visit us in the heart of Zurich
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Our clinic is centrally located with easy access by public
              transport and on-site parking for patients. Walk in, call, or
              book online — we are ready to help.
            </p>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-center gap-3 text-foreground/80">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-4 w-4" />
                </span>
                Bahnhofstrasse 42, 8001 Zurich, Switzerland
              </li>
              <li className="flex items-center gap-3 text-foreground/80">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-4 w-4" />
                </span>
                +41 44 555 0190
              </li>
              <li className="flex items-center gap-3 text-foreground/80">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-4 w-4" />
                </span>
                care@nikitausov-clinic.com
              </li>
            </ul>
            <Link
              href="/contact"
              className="group mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:shadow-glow"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-secondary">
            <div className="bg-grid h-64 w-full mask-fade-b" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center gap-2 rounded-full bg-background/90 px-4 py-2 text-sm font-medium text-foreground shadow-soft">
                <MapPin className="h-4 w-4 text-primary" />
                Interactive map — see contact page
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <CtaBand />
      </section>
    </>
  );
}
