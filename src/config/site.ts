import type { Metadata } from 'next';

export const siteConfig = {
  name: 'Aaramv Reality',
  tagline: 'Trusted Homes. Transparent Choices.',
  description:
    'Aaramv Reality helps Bangalore buyers and investors choose verified properties with trusted advisory, transparent guidance, and site visit support.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  ogImage:
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE ?? '+91 98765 43210',
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? 'hello@aaramv.in',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919876543210',
  address: {
    locality: 'Bengaluru',
    region: 'Karnataka',
    country: 'IN',
  },
  links: {
    home: '/',
    listings: '/listings',
    about: '/about',
    contact: '/contact',
    privacy: '/privacy-policy',
    terms: '/terms-and-conditions',
  },
  keywords: [
    'Indian real estate',
    'verified properties',
    'Bengaluru apartments',
    'villa projects',
    'property advisory',
    'RERA property listings',
    'site visit booking',
  ],
};

export const defaultSeo: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Bangalore real estate advisory platform`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};
