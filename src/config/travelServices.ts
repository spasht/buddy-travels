import type { FAQItem, TravelServiceConfig } from '../types';

export const CORE_TRAVEL_SERVICES: TravelServiceConfig[] = [
  {
    id: 'air-ticket-booking',
    title: 'Air Ticket Booking',
    description:
      'Connect with our team to enquire about flight options for your international and domestic travel requirements.',
    ctaLabel: 'Enquire for Flights',
    routePath: '/flights',
    image: '/images/travel/service-flights.webp',
    imageAlt: 'Commercial aircraft wing soaring above golden sunset clouds',
    iconName: 'Plane',
  },
  {
    id: 'hotel-booking',
    title: 'Hotel Booking',
    description:
      'Explore accommodation options based on your destination, travel dates and preferences.',
    ctaLabel: 'Find Hotel Options',
    routePath: '/hotels',
    image: '/images/travel/service-hotels.webp',
    imageAlt: 'Luxury tropical resort poolside lounge and modern architecture',
    iconName: 'Building2',
  },
  {
    id: 'customized-tour-packages',
    title: 'Customized Tour Packages',
    description:
      'Plan a travel experience tailored to your destination preferences, interests and budget.',
    ctaLabel: 'Customize My Trip',
    routePath: '/customized-tours',
    image: '/images/travel/service-custom.webp',
    imageAlt: 'Evening resort courtyard reflecting twilight sky for customized tours',
    iconName: 'Compass',
  },
  {
    id: 'visa-services',
    title: 'Visa Services',
    description:
      'Get assistance understanding visa and travel authorization requirements for your international journey.',
    ctaLabel: 'Explore Visa Services',
    routePath: '/visa-services',
    image: '/images/travel/service-visa.webp',
    imageAlt: 'International passports and boarding passes prepared for visa assistance',
    iconName: 'FileCheck2',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Multiple International Destinations',
    description:
      'Explore holiday enquiries for Dubai, Vietnam, Thailand, Singapore, Malaysia and ocean cruises from Singapore.',
    iconName: 'Globe2' as const,
  },
  {
    title: 'Customized Travel Planning',
    description:
      'Share your preferred pace, travel group style, stay preferences and budget for a bespoke enquiry discussion.',
    iconName: 'Compass' as const,
  },
  {
    title: 'Visa Assistance',
    description:
      'Receive attentive guidance for tourist visas, electronic travel authorizations and pre-arrival declarations.',
    iconName: 'FileCheck2' as const,
  },
  {
    title: 'Flight and Hotel Booking Assistance',
    description:
      'Enquire about international and domestic air tickets alongside accommodation options matched to your itinerary.',
    iconName: 'Plane' as const,
  },
  {
    title: 'Cruise Holiday Enquiries',
    description:
      'Coordinate Genting Cruise Singapore enquiries together with pre- and post-cruise city travel support.',
    iconName: 'Ship' as const,
  },
  {
    title: 'Direct Customer Communication',
    description:
      'Speak directly with our travel desk via phone, email or WhatsApp without complex automated hoops.',
    iconName: 'MessageCircle' as const,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01',
    title: 'Choose Your Destination',
    description:
      'Explore international destinations and select your preferred travel experience.',
    iconName: 'MapPin' as const,
  },
  {
    stepNumber: '02',
    title: 'Share Your Requirements',
    description: 'Tell us your travel dates, preferences and budget.',
    iconName: 'ClipboardList' as const,
  },
  {
    stepNumber: '03',
    title: 'Discuss Your Options',
    description:
      'Connect with Buddy Journey Travel to discuss available travel and visa assistance options.',
    iconName: 'MessageSquare' as const,
  },
  {
    stepNumber: '04',
    title: 'Confirm Your Arrangements',
    description:
      'Review the applicable details, pricing and terms before proceeding with your travel arrangements.',
    iconName: 'CheckCircle2' as const,
  },
];

export const GENERAL_FAQS: FAQItem[] = [
  {
    question: 'Which international and domestic destinations do you offer?',
    answer:
      'Buddy Journey Travel offers international holiday enquiries for Dubai, Vietnam, Thailand, Singapore, Malaysia, Indonesia, Almaty (Kazakhstan), Baku (Azerbaijan), Uzbekistan, Georgia, Armenia, Maldives, Mauritius and cruise travel from Singapore, alongside domestic Indian destinations including Gujarat, Rajasthan, Andaman & Nicobar, Himachal Pradesh, Lakshadweep, Goa, Kerala, Ooty and Kedarkantha.',
  },
  {
    question: 'Can I customize my holiday package?',
    answer:
      'Yes. You can share your travel preferences, dates, budget and requirements through the customized tour enquiry form.',
  },
  {
    question: 'Do you provide visa assistance?',
    answer:
      'Yes. Buddy Journey Travel provides visa and travel authorization assistance enquiries for multiple international destinations.',
  },
  {
    question: 'Is visa approval guaranteed?',
    answer:
      'No. Visa approval and entry permission are determined by the relevant government or immigration authority.',
  },
  {
    question: 'How long does visa processing take?',
    answer:
      'Processing times vary depending on the destination, visa category, applicant details and relevant authority. Contact our team to discuss current information.',
  },
  {
    question: 'Can I book flights and hotels through Buddy Journey Travel?',
    answer:
      'You can contact Buddy Journey Travel to enquire about flight and hotel booking options.',
  },
  {
    question: 'Do you offer cruise holidays?',
    answer:
      'You can enquire about cruise travel opportunities from Singapore.',
  },
  {
    question: 'How can I get a customized quotation?',
    answer:
      'Submit your travel requirements through the enquiry form or contact Buddy Journey Travel directly through WhatsApp.',
  },
  {
    question: 'How can I contact your visa assistance team?',
    answer:
      'Email Visa.buddydesk12@gmail.com or contact the business using its supplied phone numbers (+91 9990991474 or +91 9725443380).',
  },
];
