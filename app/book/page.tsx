'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  Loader2,
  User,
  Mail,
  Phone,
  Stethoscope,
  FileText,
  CalendarCheck,
  PartyPopper,
  ChevronDown,
  AlertCircle,
} from 'lucide-react';
import { doctors } from '@/lib/data';
import { PageHero } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';

const timeSlots = [
  '08:00', '09:00', '10:00', '11:00',
  '12:00', '14:00', '15:00', '16:00',
  '17:00', '18:00', '19:00',
];

const visitTypes = [
  'In-person consultation',
  'Video consultation',
  'Follow-up visit',
  'New patient screening',
];

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  doctorId: string;
  date: Date | undefined;
  time: string;
  visitType: string;
  notes: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  doctorId: '',
  date: undefined,
  time: '',
  visitType: '',
  notes: '',
};

export default function BookPage() {
  return (
    <Suspense fallback={<BookPageFallback />}>
      <BookPageContent />
    </Suspense>
  );
}

function BookPageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
    </div>
  );
}

function BookPageContent() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const preselect = searchParams.get('doctor');
  useEffect(() => {
    if (preselect && doctors.some((d) => d.id === preselect)) {
      setForm((f) => ({ ...f, doctorId: preselect }));
    }
  }, [preselect]);

  const selectedDoctor = useMemo(
    () => doctors.find((d) => d.id === form.doctorId),
    [form.doctorId]
  );

  const update = (key: keyof FormState, value: string | Date | undefined) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.firstName.trim()) next.firstName = 'Please enter your first name.';
    if (!form.lastName.trim()) next.lastName = 'Please enter your last name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter your phone number.';
    } else if (form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.doctorId) next.doctorId = 'Please choose a doctor.';
    if (!form.date) next.date = 'Please select a date.';
    if (!form.time) next.time = 'Please select a time.';
    if (!form.visitType) next.visitType = 'Please choose a visit type.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1400);
  };

  const resetForm = () => {
    setForm(initialState);
    setErrors({});
    setSuccess(false);
  };

  const today = new Date();
  const minDate = new Date(today);
  minDate.setDate(today.getDate() + 1);

  return (
    <>
      <PageHero
        eyebrow="Book an appointment"
        title="Schedule your visit in minutes"
        description="Choose your physician, pick a time that works for you, and we will confirm your appointment right away."
        image="https://images.pexels.com/photos/7789620/pexels-photo-7789620.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <Reveal className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft-lg">
          <div className="grid lg:grid-cols-12">
            <aside className="relative hidden overflow-hidden bg-primary p-8 text-primary-foreground lg:col-span-4 lg:flex lg:flex-col">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <CalendarCheck className="h-6 w-6" />
                </span>
                <h2 className="mt-6 font-heading text-2xl font-bold">
                  A few details is all we need
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
                  Fill in the form and our team will send a confirmation to your
                  email within minutes. For urgent matters, please call us
                  directly.
                </p>
                <ul className="mt-8 space-y-4 text-sm">
                  {[
                    'Real-time confirmation by email',
                    'Reschedule anytime, no fees',
                    'All major insurance plans accepted',
                    'Private and discreet at every step',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span className="text-primary-foreground/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="p-6 sm:p-10 lg:col-span-8">
              <form onSubmit={onSubmit} className="space-y-6" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FloatField
                    label="First name"
                    error={errors.firstName}
                    value={form.firstName}
                  >
                    <input
                      type="text"
                      placeholder=" "
                      value={form.firstName}
                      onChange={(e) => update('firstName', e.target.value)}
                      className="float-input"
                    />
                  </FloatField>
                  <FloatField
                    label="Last name"
                    error={errors.lastName}
                    value={form.lastName}
                  >
                    <input
                      type="text"
                      placeholder=" "
                      value={form.lastName}
                      onChange={(e) => update('lastName', e.target.value)}
                      className="float-input"
                    />
                  </FloatField>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FloatField
                    label="Email address"
                    error={errors.email}
                    value={form.email}
                  >
                    <input
                      type="email"
                      placeholder=" "
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className="float-input"
                    />
                  </FloatField>
                  <FloatField
                    label="Phone number"
                    error={errors.phone}
                    value={form.phone}
                  >
                    <input
                      type="tel"
                      placeholder=" "
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className="float-input"
                    />
                  </FloatField>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FloatField
                    label="Doctor"
                    error={errors.doctorId}
                    value={form.doctorId}
                    icon={<ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />}
                  >
                    <select
                      value={form.doctorId}
                      onChange={(e) => update('doctorId', e.target.value)}
                      className="float-input"
                    >
                      <option value="" disabled>
                        
                      </option>
                      {doctors.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </FloatField>
                  <FloatField
                    label="Specialty"
                    value={selectedDoctor?.specialty ?? ''}
                    disabled
                  >
                    <input
                      type="text"
                      placeholder=" "
                      value={selectedDoctor?.specialty ?? ''}
                      readOnly
                      disabled={!selectedDoctor}
                      className="float-input cursor-not-allowed"
                    />
                  </FloatField>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <CalendarIcon className="h-4 w-4 text-primary" />
                      Appointment date
                    </label>
                    <div className="rounded-xl border border-border bg-background p-1">
                      <Calendar
                        mode="single"
                        selected={form.date}
                        onSelect={(d) => update('date', d)}
                        disabled={[{ before: minDate }]}
                        className="mx-auto"
                      />
                    </div>
                    {errors.date && (
                      <p className="mt-2 flex items-center gap-1 text-xs font-medium text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        {errors.date}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Clock className="h-4 w-4 text-primary" />
                      Appointment time
                    </label>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-2">
                      {timeSlots.map((slot) => {
                        const active = form.time === slot;
                        return (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => update('time', slot)}
                            className={
                              'rounded-lg border px-3 py-2 text-sm font-medium transition-all ' +
                              (active
                                ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                                : 'border-border bg-background text-foreground/70 hover:border-primary/40 hover:text-primary')
                            }
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && (
                      <p className="mt-2 flex items-center gap-1 text-xs font-medium text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                <FloatField
                  label="Visit type"
                  error={errors.visitType}
                  value={form.visitType}
                  icon={<ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />}
                >
                  <select
                    value={form.visitType}
                    onChange={(e) => update('visitType', e.target.value)}
                    className="float-input"
                  >
                    <option value="" disabled>
                      Select a visit type
                    </option>
                    {visitTypes.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </FloatField>

                <FloatField
                  label="Additional notes"
                  value={form.notes}
                >
                  <textarea
                    placeholder=" "
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    className="float-input"
                  />
                </FloatField>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming your appointment…
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="h-4 w-4" />
                      Confirm appointment
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </section>

      <AnimatePresence>
        {success && selectedDoctor && form.date && (
          <SuccessModal
            name={`${form.firstName} ${form.lastName}`}
            doctor={selectedDoctor.name}
            specialty={selectedDoctor.specialty}
            date={format(form.date, 'EEEE, d MMMM yyyy')}
            time={form.time}
            visitType={form.visitType}
            onClose={resetForm}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function FloatField({
  label,
  error,
  value,
  disabled,
  icon,
  children,
}: {
  label: string;
  error?: string;
  value: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const floated = value.length > 0;
  return (
    <div>
      <div
        className={
          'float-label ' +
          (floated ? 'is-floated ' : '') +
          (error ? 'is-error ' : '')
        }
      >
        {children}
        {icon}
        <label>{label}</label>
      </div>
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-destructive">
          <AlertCircle className="h-3 w-3" />
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessModal({
  name,
  doctor,
  specialty,
  date,
  time,
  visitType,
  onClose,
}: {
  name: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  visitType: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft-lg"
      >
        <div className="flex flex-col items-center text-center">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary"
          >
            <PartyPopper className="h-8 w-8" />
          </motion.span>
          <h2 className="mt-5 font-heading text-2xl font-bold text-foreground">
            Appointment confirmed
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Thank you, {name}. A confirmation has been sent to your email. We
            look forward to seeing you.
          </p>
        </div>
        <dl className="mt-6 space-y-3 rounded-2xl bg-secondary/50 p-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Doctor</dt>
            <dd className="font-semibold text-foreground">{doctor}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Specialty</dt>
            <dd className="font-semibold text-foreground">{specialty}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Date</dt>
            <dd className="font-semibold text-foreground">{date}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Time</dt>
            <dd className="font-semibold text-foreground">{time}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Visit type</dt>
            <dd className="font-semibold text-foreground">{visitType}</dd>
          </div>
        </dl>
        <button
          onClick={onClose}
          className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-all hover:shadow-glow"
        >
          Done
        </button>
      </motion.div>
    </div>
  );
}
