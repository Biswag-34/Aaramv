import { JsonLd } from '@/components/seo/json-ld';
import { Container } from '@/components/ui/container';
import { breadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Terms and Conditions',
  description: 'Aaramv Reality terms and conditions for informational Bangalore real estate advisory.',
  path: '/terms-and-conditions',
  keywords: ['Aaramv Reality terms', 'real estate terms India', 'property disclaimer'],
});

const sections = [
  ['Informational purpose', 'The website provides property discovery, advisory, and lead generation information. It is not a final offer, allotment, booking confirmation, or legal title verification.'],
  ['Verification required', 'All property details, RERA numbers, approvals, prices, taxes, charges, possession timelines, carpet areas, and availability should be verified before any transaction.'],
  ['Price changes', 'Prices and offers may change at the discretion of developers, owners, or representatives. Aaramv Reality does not guarantee price validity unless separately confirmed.'],
  ['Availability', 'No property availability is guaranteed unless confirmed directly by the authorized seller, developer, landlord, or business representative.'],
  ['User responsibility', 'Users should perform legal, financial, and technical due diligence before purchase, rent, booking, or investment decisions.'],
  ['Lead communication', 'By submitting an enquiry, users consent to being contacted for property-related assistance, site visits, callbacks, and shortlist support.'],
];

export default function TermsPage() {
  return (
    <main className="py-16 sm:py-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Terms and Conditions', path: '/terms-and-conditions' },
        ])}
      />
      <Container className="max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-bronze">Legal</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-estate-ink">Terms and Conditions</h1>
        <p className="mt-5 text-sm leading-7 text-estate-slate">
          These terms outline the informational nature of Aaramv Reality property advisory and should be
          reviewed before production.
        </p>
        <div className="mt-10 grid gap-5">
          {sections.map(([title, copy]) => (
            <section key={title} className="rounded-[1.25rem] border border-estate-ink/10 bg-white p-6">
              <h2 className="font-display text-3xl font-semibold text-estate-ink">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-estate-slate">{copy}</p>
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}
