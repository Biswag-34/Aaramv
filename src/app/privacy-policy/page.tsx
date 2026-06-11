import { JsonLd } from '@/components/seo/json-ld';
import { Container } from '@/components/ui/container';
import { breadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: 'Aaramv Reality privacy policy for property enquiries and advisory communication.',
  path: '/privacy-policy',
  keywords: ['Aaramv Reality privacy policy', 'real estate privacy policy India'],
});

const sections = [
  ['Information we collect', 'We may collect name, phone number, email, preferred location, budget, property type, message, and enquiry context when a visitor submits a form or contacts the business.'],
  ['How we use information', 'Information is used to respond to enquiries, schedule site visits, share property options, provide advisory support, and improve website experience.'],
  ['Property information disclaimer', 'Property details are subject to verification. Prices, availability, specifications, possession dates, and offers may change without notice.'],
  ['RERA verification', 'RERA details shown on the website should be independently verified by users through official channels before making a purchase decision.'],
  ['Data sharing', 'Lead information may be shared with authorized internal team members or relevant property representatives only for enquiry fulfillment.'],
  ['No guarantee', 'The website is for informational and lead generation purposes and does not guarantee property availability unless confirmed in writing.'],
];

export default function PrivacyPolicyPage() {
  return (
    <main className="py-16 sm:py-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />
      <Container className="max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-bronze">Legal</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-estate-ink">Privacy Policy</h1>
        <p className="mt-5 text-sm leading-7 text-estate-slate">
          This policy explains how Aaramv Reality handles enquiry and property preference information. It
          should be reviewed by counsel before a production launch.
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
