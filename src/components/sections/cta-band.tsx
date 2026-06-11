import { CalendarDays, MessageCircle } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

type CtaBandProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function CtaBand({
  eyebrow = 'Move with clarity',
  title = 'Find your right Bangalore property.',
  description = 'Share your budget, location, and timeline. Aaramv Reality will help you shortlist verified options with clarity.',
}: CtaBandProps) {
  return (
    <section className="bg-estate-ink py-8 text-white sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 shadow-premium sm:rounded-[2rem] sm:p-10 lg:p-12">
          <div className="absolute inset-0 bg-estate-grid bg-[length:42px_42px] opacity-30" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-estate-gold">{eyebrow}</p>
              <h2 className="mt-3 font-display text-[2rem] font-semibold leading-tight sm:mt-4 sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:mt-4 sm:text-base sm:leading-7">{description}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact?cta=book-consultation" className="w-full sm:w-auto">
                <CalendarDays size={18} aria-hidden="true" />
                Book consultation
              </ButtonLink>
              <ButtonLink href="/contact?cta=request-callback" variant="light" className="w-full sm:w-auto">
                <MessageCircle size={18} aria-hidden="true" />
                Request callback
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
