import { CheckCircle2 } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Thank You',
  description: 'Thank you for contacting Aaramv Reality.',
  path: '/thank-you',
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <main className="py-20 sm:py-28">
      <Container className="max-w-3xl text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-estate-sage/15 text-estate-sage">
          <CheckCircle2 size={32} aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-5xl font-semibold text-estate-ink">Thank you</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-estate-slate">
          Your request has been received. An Aaramv Reality advisor can use your property context to follow
          up with a sharper shortlist, pricing note, or site visit plan.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/listings" variant="primary">
            Browse listings
          </ButtonLink>
          <ButtonLink href="/" variant="ghost">
            Back home
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
