import lightLogoUrl from '../assets/logos/buddy-journey-light.webp';
import darkLogoUrl from '../assets/logos/buddy-journey-dark.webp';
import buddyGroupLogoUrl from '../assets/logos/buddy-group.webp';
import buddyHolidayLogoUrl from '../assets/logos/buddy-holiday.webp';
import buddyVisaLogoUrl from '../assets/logos/buddy-visa.webp';

export interface PhoneContact {
  display: string;
  href: string;
  rawDigits: string;
  label: string;
}

export const BUSINESS_CONFIG = {
  name: 'BUDDY JOURNEY TRAVEL',
  shortName: 'Buddy Journey',
  tagline: 'Your Travel Buddy',
  processSlogan: 'Plan - Book - Travel',
  marketingTagline: 'Your Travel Buddy • Plan - Book - Travel',
  description:
    'Buddy Journey Travel brings international holiday enquiries, visa & travel authorization assistance, air ticket booking, hotel booking, cruise travel and customized tour packages together under one roof.',
  logo: {
    lightSrc: lightLogoUrl,
    darkSrc: darkLogoUrl,
    alt: 'Buddy Journey Travel - Your Travel Buddy',
  },
  groupBrands: [
    {
      name: 'Buddy Group — Together Towards More',
      logoSrc: buddyGroupLogoUrl,
      to: '/about',
    },
    {
      name: 'Buddy Holiday — Your Travel Buddy',
      logoSrc: buddyHolidayLogoUrl,
      to: '/holidays',
    },
    {
      name: 'Buddy Visa — Your Visa Partner',
      logoSrc: buddyVisaLogoUrl,
      to: '/visa-services',
    },
  ],
  phones: {
    primary: {
      display: '+91 9990991474',
      href: 'tel:+919990991474',
      rawDigits: '919990991474',
      label: 'Primary Travel & WhatsApp Desk',
    } as PhoneContact,
    secondary: {
      display: '+91 9725443380',
      href: 'tel:+919725443380',
      rawDigits: '919725443380',
      label: 'Secondary Travel Desk',
    } as PhoneContact,
  },
  emails: {
    general: 'buddydesk12@gmail.com',
    generalHref: 'mailto:buddydesk12@gmail.com',
    visa: 'Visa.buddydesk12@gmail.com',
    visaHref: 'mailto:Visa.buddydesk12@gmail.com',
  },
  whatsapp: {
    defaultNumber: '919990991474',
    baseUrl: 'https://wa.me/919990991474',
    defaultMessage:
      'Hello Buddy Journey Travel, I would like to enquire about your travel and visa services.',
  },
  // Configurable fields: intentionally null until the business provides verified details.
  address: null as string | null,
  businessHours: null as string | null,
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || '',
  disclaimer:
    'Buddy Journey Travel provides travel booking enquiries, visa assistance and related travel services. Visa approval, immigration clearance and entry permission are determined solely by the relevant government authorities. Visa requirements, processing times and fees may change without notice. Flight, hotel, cruise and holiday availability and pricing are subject to confirmation and the applicable provider’s terms.',
  legalNotice:
    'Note: Draft policy template provided for business and legal review prior to final publication.',
} as const;
