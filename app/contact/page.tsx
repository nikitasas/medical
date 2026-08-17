'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  Siren,
  Navigation,
  AlertCircle,
} from 'lucide-react';
import { clinicInfo, faqs } from '@/lib/data';
import { PageHero } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { SectionHeading } from '@/components/site/section-heading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 1200);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We are here to help, whenever you need"
        description="Reach our team by phone, email, or the form below. For emergencies, our line is open around the clock."
        image="https://images.pexels.com/photos/7789647/pexels-photo-7789647.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We typically respond within one business day. For urgent medical
                concerns, please call us directly.
              </p>
              <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <ContactField label="Your name" value={form.name}>
                    <input
                      type="text"
                      placeholder=" "
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="float-input"
                    />
                  </ContactField>
                  <ContactField label="Email address" value={form.email}>
                    <input
                      type="email"
                      placeholder=" "
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="float-input"
                    />
                  </ContactField>
                </div>
                <ContactField label="Subject" value={form.subject}>
                  <input
                    type="text"
                    placeholder=" "
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="float-input"
                  />
                </ContactField>
                <ContactField label="How can we help?" value={form.message}>
                  <textarea
                    placeholder=" "
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="float-input"
                  />
                </ContactField>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending message…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send message
                    </>
                  )}
                </button>
                <AnimatePresence>
                  {sent && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2 text-sm font-medium text-primary"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Thank you — your message has been sent.
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </Reveal>

          {/* Contact info */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="space-y-4">
              <InfoCard
                icon={<MapPin className="h-5 w-5" />}
                title="Clinic address"
                lines={[clinicInfo.address]}
              />
              <InfoCard
                icon={<Phone className="h-5 w-5" />}
                title="Phone"
                lines={[clinicInfo.phone]}
                href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}
              />
              <InfoCard
                icon={<Mail className="h-5 w-5" />}
                title="Email"
                lines={[clinicInfo.email]}
                href={`mailto:${clinicInfo.email}`}
              />
              <InfoCard
                icon={<Clock className="h-5 w-5" />}
                title="Working hours"
                lines={clinicInfo.hours.map(
                  (h) => `${h.day}: ${h.time}`
                )}
              />
              <div className="flex items-start gap-4 rounded-2xl border border-destructive/30 bg-destructive/5 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                  <Siren className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    Emergency contact
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    For life-threatening emergencies, call your local emergency
                    number. For urgent clinic matters, our line is open 24/7:
                  </p>
                  <a
                    href={`tel:${clinicInfo.emergency.replace(/\s/g, '')}`}
                    className="mt-2 inline-block text-base font-bold text-destructive"
                  >
                    {clinicInfo.emergency}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map placeholder */}
        <Reveal className="mt-10 overflow-hidden rounded-3xl border border-border bg-secondary shadow-soft">
          <div className="relative h-80 w-full bg-grid sm:h-96">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 rounded-2xl bg-background/90 px-6 py-5 shadow-soft-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Navigation className="h-6 w-6" />
                </span>
                <p className="text-sm font-semibold text-foreground">
                  {clinicInfo.address}
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 md:py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know before your visit. Can't find your answer? Just reach out — we're happy to help."
        />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`item-${i}`}
                className="rounded-2xl border border-border bg-card px-5 data-[state=open]:shadow-soft"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>
    </>
  );
}

function ContactField({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  const floated = value.length > 0;
  return (
    <div className={'float-label ' + (floated ? 'is-floated' : '')}>
      {children}
      <label>{label}</label>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  lines,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  lines: string[];
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-soft-lg">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </span>
      <div>
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
        {lines.map((line, i) => (
          <p key={i} className="mt-1 text-sm text-muted-foreground">
            {href ? (
              <a href={href} className="transition-colors hover:text-primary">
                {line}
              </a>
            ) : (
              line
            )}
          </p>
        ))}
      </div>
    </div>
  );
}
