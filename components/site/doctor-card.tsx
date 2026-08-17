'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Languages, BadgeCheck, Calendar } from 'lucide-react';
import type { Doctor } from '@/lib/data';
import { staggerItem } from '@/components/site/reveal';

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-soft-lg"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
          <BadgeCheck className="h-3.5 w-3.5" />
          {doctor.experience} yrs experience
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/70">
            {doctor.specialty}
          </p>
          <h3 className="font-heading text-lg font-bold text-white">
            {doctor.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {doctor.bio}
        </p>
        <div className="mt-4 space-y-2 text-sm text-foreground/80">
          <p className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{doctor.education[0]}</span>
          </p>
          <p className="flex items-start gap-2">
            <Languages className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{doctor.languages.join(', ')}</span>
          </p>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <Link
            href={`/doctors#${doctor.id}`}
            className="text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View profile
          </Link>
          <Link
            href={`/book?doctor=${doctor.id}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-all hover:brightness-105"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
