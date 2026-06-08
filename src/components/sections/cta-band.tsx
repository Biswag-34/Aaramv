import { CalendarDays, MessageCircle } from 'lucide-react';
import { CtaModalButton } from '@/components/forms/cta-modal-button';
import { Container } from '@/components/ui/container';

type CtaBandProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function CtaBand({
  eyebrow = 'Move with clarity',
  title = 'Tell us what you want. We will shortlist the right homes.',
  description = 'Share your budget, preferred location, and timeline. Aaramv will help you move from discovery to verified site visits without noise.',
}: CtaBandProps) {
  return (
    <section className="bg-estate-ink py-16 text-white sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-premium sm:p-10 lg:p-12">
          <div className="absolute inset-0 bg-estate-grid bg-[length:42px_42px] opacity-30" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-estate-gold">{eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">{description}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <CtaModalButton
                buttonLabel="Book consultation"
                modalTitle="Book a free consultation"
                sourcePage="cta-band"
                ctaType="book-consultation"
                defaultMessage="I want a free consultation for my property requirement."
                icon={<CalendarDays size={18} aria-hidden="true" />}
              />
              <CtaModalButton
                buttonLabel="Request callback"
                modalTitle="Request a callback"
                sourcePage="cta-band"
                ctaType="request-callback"
                defaultMessage="Please call me back about my property requirement."
                variant="light"
                icon={<MessageCircle size={18} aria-hidden="true" />}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
