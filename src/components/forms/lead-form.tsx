'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

type LeadFormProps = {
  compact?: boolean;
  sourcePage: string;
  ctaType: string;
  title?: string;
  eyebrow?: string;
  description?: string;
  defaultMessage?: string;
  redirectTo?: string;
  onSuccess?: () => void;
  showMessage?: boolean;
  submitLabel?: string;
  className?: string;
  tone?: 'light' | 'warm' | 'dark';
};

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function LeadForm({
  compact = false,
  sourcePage,
  ctaType,
  title = 'Tell us your requirement',
  eyebrow = 'Free consultation',
  description = 'Share a few basics and an Aaramv advisor will help you shortlist better-fit Bangalore properties.',
  defaultMessage = '',
  redirectTo,
  onSuccess,
  showMessage = false,
  submitLabel = 'Get my shortlist',
  className = '',
  tone = 'light',
}: LeadFormProps) {
  const router = useRouter();
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function submitLead(form: HTMLFormElement) {
    setSubmitState('submitting');
    setErrorMessage('');

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      email: String(formData.get('email') ?? ''),
      budget: String(formData.get('budget') ?? ''),
      preferredLocation: String(formData.get('location') ?? ''),
      propertyType: String(formData.get('propertyType') ?? ''),
      message: String(formData.get('message') ?? ''),
      sourcePage,
      ctaType,
    };

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const body = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(body.error || 'Unable to submit request.');
      }

      setSubmitState('success');
      form.reset();
      onSuccess?.();

      if (redirectTo) {
        window.setTimeout(() => router.push(redirectTo), 700);
      }
    } catch (error) {
      setSubmitState('error');
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to submit request. Please try calling or WhatsApp instead.',
      );
    }
  }

  if (submitState === 'success') {
    return (
      <div className={`rounded-[1.5rem] border border-estate-sage/30 bg-estate-sage/10 p-5 text-estate-ink ${className}`}>
        <CheckCircle2 className="text-estate-sage" size={26} aria-hidden="true" />
        <h3 className="mt-3 font-display text-2xl font-semibold">Request captured</h3>
        <p className="mt-2 text-sm leading-6 text-estate-slate">
          Your enquiry is saved with page and CTA context. The advisory team can now follow up with
          a sharper recommendation.
        </p>
      </div>
    );
  }

  const toneClasses = {
    light: 'border-estate-ink/10 bg-white text-estate-ink shadow-[0_18px_60px_rgba(6,35,58,0.08)]',
    warm: 'border-estate-bronze/18 bg-white text-estate-ink shadow-[0_18px_55px_rgba(6,35,58,0.11)]',
    dark: 'border-white/10 bg-estate-ink text-white shadow-premium',
  };
  const fieldClasses =
    tone === 'dark'
      ? 'border-white/10 bg-white/[0.08] text-white placeholder:text-white/45 focus:border-estate-gold'
      : 'border-estate-ink/10 bg-estate-ivory text-estate-ink placeholder:text-estate-slate/70 focus:border-estate-bronze';
  const labelClasses = tone === 'dark' ? 'text-white/85' : 'text-estate-ink';
  const mutedClasses = tone === 'dark' ? 'text-white/62' : 'text-estate-slate';

  return (
    <form
      className={`rounded-[1.25rem] border p-3 sm:rounded-[1.5rem] sm:p-4 ${toneClasses[tone]} ${className}`}
      onSubmit={(event) => {
        event.preventDefault();
        void submitLead(event.currentTarget);
      }}
    >
      <p className={`text-[0.68rem] font-bold uppercase tracking-[0.24em] ${tone === 'dark' ? 'text-estate-gold' : 'text-estate-bronze'}`}>
        {eyebrow}
      </p>
      <h3 className="mt-1.5 font-display text-[1.35rem] font-semibold leading-tight sm:text-2xl">{title}</h3>
      <p className={`mt-1.5 text-xs leading-5 sm:text-sm sm:leading-6 ${mutedClasses}`}>{description}</p>
      {!showMessage ? <input type="hidden" name="message" value={defaultMessage} /> : null}
      <div className={`mt-3 grid gap-2.5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <label className={`grid gap-1.5 text-xs font-bold ${labelClasses}`}>
          Name
          <input
            required
            name="name"
            className={`min-h-10 rounded-xl border px-3 text-sm font-medium outline-none transition sm:min-h-11 sm:rounded-2xl ${fieldClasses}`}
            placeholder="Your name"
          />
        </label>
        <label className={`grid gap-1.5 text-xs font-bold ${labelClasses}`}>
          Phone
          <input
            required
            name="phone"
            inputMode="tel"
            pattern="[0-9+ ]{8,15}"
            className={`min-h-10 rounded-xl border px-3 text-sm font-medium outline-none transition sm:min-h-11 sm:rounded-2xl ${fieldClasses}`}
            placeholder="+91 98765 43210"
          />
        </label>
        <label className={`grid gap-1.5 text-xs font-bold ${labelClasses}`}>
          Budget
          <select
            name="budget"
            className={`min-h-10 rounded-xl border px-3 text-sm font-medium outline-none transition sm:min-h-11 sm:rounded-2xl ${fieldClasses}`}
            defaultValue=""
          >
            <option value="" disabled>
              Select budget
            </option>
            <option>Below Rs. 75 L</option>
            <option>Rs. 75 L - 1.5 Cr</option>
            <option>Rs. 1.5 Cr - 3 Cr</option>
            <option>Above Rs. 3 Cr</option>
          </select>
        </label>
        <label className={`grid gap-1.5 text-xs font-bold ${labelClasses}`}>
          Location
          <input
            name="location"
            className={`min-h-10 rounded-xl border px-3 text-sm font-medium outline-none transition sm:min-h-11 sm:rounded-2xl ${fieldClasses}`}
            placeholder="Preferred locality"
          />
        </label>
        <label className={`grid gap-1.5 text-xs font-bold ${labelClasses}`}>
          Property type
          <select
            name="propertyType"
            className={`min-h-10 rounded-xl border px-3 text-sm font-medium outline-none transition sm:min-h-11 sm:rounded-2xl ${fieldClasses}`}
            defaultValue=""
          >
            <option value="" disabled>
              Select type
            </option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Plot</option>
            <option>Commercial</option>
          </select>
        </label>
        {showMessage ? (
          <label className={`grid gap-1.5 text-xs font-bold ${labelClasses} ${compact ? '' : 'sm:col-span-2'}`}>
            Message
            <textarea
              name="message"
              className={`min-h-[4.5rem] rounded-xl border px-3 py-2 text-sm font-medium outline-none transition sm:min-h-20 sm:rounded-2xl ${fieldClasses}`}
              placeholder="Tell us the next step you want"
              defaultValue={defaultMessage}
            />
          </label>
        ) : null}
      </div>

      {submitState === 'error' ? (
        <div className="mt-4 flex gap-2 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold leading-6 text-red-700">
          <AlertCircle className="mt-0.5 shrink-0" size={17} aria-hidden="true" />
          {errorMessage}
        </div>
      ) : null}

      <Button className="mt-3 w-full" type="submit" disabled={submitState === 'submitting'}>
        {submitState === 'submitting' ? <Loader2 className="animate-spin" size={17} aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
        {submitState === 'submitting' ? 'Submitting...' : submitLabel}
      </Button>
      <p className={`mt-2 text-center text-xs leading-5 ${mutedClasses}`}>
        No spam. One advisor follow-up with property context, pricing, and visit options.
      </p>
    </form>
  );
}
