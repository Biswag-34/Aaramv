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
  defaultMessage?: string;
  redirectTo?: string;
  onSuccess?: () => void;
  showMessage?: boolean;
};

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function LeadForm({
  compact = false,
  sourcePage,
  ctaType,
  title = 'Tell us your requirement',
  defaultMessage = '',
  redirectTo,
  onSuccess,
  showMessage = false,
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
      <div className="rounded-[1.5rem] border border-estate-sage/30 bg-estate-sage/10 p-5 text-estate-ink">
        <CheckCircle2 className="text-estate-sage" size={26} aria-hidden="true" />
        <h3 className="mt-3 font-display text-2xl font-semibold">Request captured</h3>
        <p className="mt-2 text-sm leading-6 text-estate-slate">
          Your enquiry has been submitted with source and CTA tracking. The advisory team can now
          follow up from the leads collection.
        </p>
      </div>
    );
  }

  return (
    <form
      className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-5 shadow-[0_18px_60px_rgba(8,17,31,0.08)]"
      onSubmit={(event) => {
        event.preventDefault();
        void submitLead(event.currentTarget);
      }}
    >
      <h3 className="font-display text-2xl font-semibold text-estate-ink">{title}</h3>
      {!showMessage ? <input type="hidden" name="message" value={defaultMessage} /> : null}
      <div className={`mt-5 grid gap-3 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          Name
          <input
            required
            name="name"
            className="min-h-12 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 font-medium outline-none transition focus:border-estate-bronze"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          Phone
          <input
            required
            name="phone"
            inputMode="tel"
            pattern="[0-9+ ]{8,15}"
            className="min-h-12 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 font-medium outline-none transition focus:border-estate-bronze"
            placeholder="+91 98765 43210"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          Budget
          <select
            name="budget"
            className="min-h-12 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 font-medium outline-none transition focus:border-estate-bronze"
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
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          Location
          <input
            name="location"
            className="min-h-12 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 font-medium outline-none transition focus:border-estate-bronze"
            placeholder="Preferred locality"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          Property type
          <select
            name="propertyType"
            className="min-h-12 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 font-medium outline-none transition focus:border-estate-bronze"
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
          <label className={`grid gap-2 text-sm font-bold text-estate-ink ${compact ? '' : 'sm:col-span-2'}`}>
            Message
            <textarea
              name="message"
              className="min-h-24 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 py-3 font-medium outline-none transition focus:border-estate-bronze"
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

      <Button className="mt-5 w-full" type="submit" disabled={submitState === 'submitting'}>
        {submitState === 'submitting' ? <Loader2 className="animate-spin" size={17} aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
        {submitState === 'submitting' ? 'Submitting...' : 'Submit requirement'}
      </Button>
    </form>
  );
}
