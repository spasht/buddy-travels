import type { VisaServiceConfig, VisaFilterCategory } from '../types';

export const VISA_FILTER_CATEGORIES: VisaFilterCategory[] = [
  'All Destinations',
  'Visa Assistance',
  'Electronic Visa Assistance',
  'Pre-Arrival Assistance',
];

const DEFAULT_ENQUIRY_PROCESS = [
  {
    step: 1,
    title: 'Share Your Travel Details',
    description:
      'Submit your intended travel dates, passport nationality, country of residence and travel purpose using our enquiry form or WhatsApp desk.',
  },
  {
    step: 2,
    title: 'Verify Applicable Category',
    description:
      'Our team reviews which visa, electronic travel authorization, or pre-arrival format applies to your passport and itinerary under current rules.',
  },
  {
    step: 3,
    title: 'Prepare Documentation Checklist',
    description:
      'Receive transparent guidance on the applicable documentation, service charges and official authority timeline expectations.',
  },
  {
    step: 4,
    title: 'Submit & Track Progress',
    description:
      'Proceed with assisted submission where applicable while keeping in mind that final approval rests strictly with the relevant authorities.',
  },
];

const DEFAULT_CONSIDERATIONS = [
  'Passport validity, blank page availability and eligibility rules depend on your nationality and official immigration regulations.',
  'Immigration policies, electronic authorization portals and entry rules may change without prior notice.',
  'Processing timelines, applicable fees and granted stay conditions are determined solely by the relevant government or immigration authority.',
  'Buddy Journey Travel provides visa and travel authorization assistance only; we do not issue visas or guarantee approval.',
];

export const VISA_SERVICES: VisaServiceConfig[] = [
  {
    slug: 'dubai',
    title: 'Dubai Tourist Visa',
    destinationName: 'Dubai (UAE)',
    flagCode: 'AE',
    routePath: '/visa-services/dubai',
    serviceCategory: 'Tourist Visa Assistance',
    filterCategory: 'Visa Assistance',
    shortDescription:
      'Connect with Buddy Journey Travel to discuss tourist visa assistance and requirements for your Dubai trip.',
    heroImage: '/images/travel/dubai-skyline.webp',
    heroAlt: 'Dubai skyline and Burj Khalifa representing Dubai visa assistance',
    overview:
      'Planning a trip to Dubai? Connect with Buddy Journey Travel to discuss tourist visa assistance and the application requirements relevant to your travel plans, passport nationality and trip duration.',
    authorizationInfo: [
      'Entry authorization formats for Dubai and the United Arab Emirates depend on passport nationality, residency permits and current UAE immigration policies.',
      'Our team discusses applicable tourist visa assistance options and confirms current checklist requirements before you proceed.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/dubai',
    relatedHolidayName: 'Dubai Holidays',
    faqs: [
      {
        question: 'Does Buddy Journey Travel issue Dubai tourist visas directly?',
        answer:
          'No. Buddy Journey Travel provides application assistance and enquiry guidance. Final visa issuance and entry clearance are determined solely by UAE immigration authorities.',
      },
      {
        question: 'When should I enquire about Dubai Tourist Visa assistance?',
        answer:
          'We recommend contacting our visa desk well ahead of your intended travel date so we can confirm current requirements and timelines applicable to your passport.',
      },
    ],
    seo: {
      title: 'Dubai Tourist Visa Assistance | Buddy Journey Travel',
      description:
        'Enquire with Buddy Journey Travel for Dubai Tourist Visa assistance, applicable requirement guidance and travel support.',
      keywords: [
        'Dubai tourist visa assistance',
        'Dubai visa enquiry',
        'UAE tourist visa support',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/dubai-skyline.webp',
    },
  },
  {
    slug: 'vietnam',
    title: 'Vietnam Visa',
    destinationName: 'Vietnam',
    flagCode: 'VN',
    routePath: '/visa-services/vietnam',
    serviceCategory: 'Electronic Visa Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Discuss Vietnam electronic visa and travel authorization assistance tailored to your travel plans.',
    heroImage: '/images/travel/vietnam-halong.webp',
    heroAlt: 'Ha Long Bay coastline representing Vietnam visa assistance',
    overview:
      'Planning to explore Ha Long Bay, Hoi An or Vietnam’s dynamic cities? Connect with Buddy Journey Travel to discuss Vietnam visa and electronic travel authorization assistance applicable to your nationality.',
    authorizationInfo: [
      'Vietnam visa eligibility, electronic authorization availability and permitted entry ports vary based on passport nationality and travel purpose.',
      'Reach out to our visa desk with your passport nationality and planned travel dates to verify current rules and preparation steps.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/vietnam',
    relatedHolidayName: 'Vietnam Holidays',
    faqs: [
      {
        question: 'Do all nationalities use the same Vietnam visa process?',
        answer:
          'No. Visa exemptions, electronic visa eligibility and embassy requirements depend on your passport nationality and current Vietnamese immigration regulations.',
      },
    ],
    seo: {
      title: 'Vietnam Visa Assistance | Buddy Journey Travel',
      description:
        'Connect with Buddy Journey Travel for Vietnam visa and electronic travel authorization assistance enquiries.',
      keywords: [
        'Vietnam visa assistance',
        'Vietnam travel authorization',
        'Vietnam tourist visa enquiry',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/vietnam-halong.webp',
    },
  },
  {
    slug: 'thailand',
    title: 'Thailand eVOA Assistance',
    destinationName: 'Thailand',
    flagCode: 'TH',
    routePath: '/visa-services/thailand',
    serviceCategory: 'Electronic Visa-on-Arrival Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Discuss Thailand eVOA and travel authorization assistance applicable to your nationality and itinerary.',
    heroImage: '/images/travel/thailand-beach.webp',
    heroAlt: 'Thailand turquoise bay representing Thailand eVOA assistance',
    overview:
      'Contact Buddy Journey Travel to discuss electronic visa-on-arrival assistance and the travel authorization requirements applicable to your nationality, arrival airport and travel purpose.',
    authorizationInfo: [
      'Thailand offers multiple entry, visa-exemption, eVOA and digital arrival procedures depending on passport nationality and current official immigration updates.',
      'Our visa desk verifies which current authorization or entry declaration applies to your passport before your departure.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/thailand',
    relatedHolidayName: 'Thailand Holidays',
    faqs: [
      {
        question: 'Is eVOA applicable to every traveller heading to Thailand?',
        answer:
          'Eligibility for Thailand eVOA, visa exemption or standard visa channels depends on your passport nationality and current Royal Thai Government rules.',
      },
    ],
    seo: {
      title: 'Thailand eVOA & Travel Authorization Assistance | Buddy Journey Travel',
      description:
        'Discuss Thailand eVOA assistance and current entry authorization guidance with Buddy Journey Travel.',
      keywords: [
        'Thailand eVOA assistance',
        'Thailand visa enquiry',
        'Thailand travel authorization',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/thailand-beach.webp',
    },
  },
  {
    slug: 'malaysia',
    title: 'Malaysia Visa Assistance',
    destinationName: 'Malaysia',
    flagCode: 'MY',
    routePath: '/visa-services/malaysia',
    serviceCategory: 'Visa & Travel Authorization Assistance',
    filterCategory: 'Visa Assistance',
    shortDescription:
      'Get clarity on Malaysia visa, digital arrival card and travel authorization options for your trip.',
    heroImage: '/images/travel/malaysia-skyline.webp',
    heroAlt: 'Petronas Twin Towers Kuala Lumpur representing Malaysia visa assistance',
    overview:
      'Connect with Buddy Journey Travel to discuss Malaysia visa assistance and any applicable digital arrival or travel authorization requirements relevant to your passport and trip dates.',
    authorizationInfo: [
      'Entry requirements for Malaysia—including visa categories and pre-arrival digital registration rules—vary depending on citizenship and official immigration notices.',
      'Our team guides you through verifying the current steps needed before departure.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/malaysia',
    relatedHolidayName: 'Malaysia Holidays',
    faqs: [
      {
        question: 'Does Buddy Journey Travel confirm Malaysia entry requirements before booking?',
        answer:
          'We assist by checking general entry steps relevant to your nationality and advising you to verify against current official Malaysian immigration directives prior to travel.',
      },
    ],
    seo: {
      title: 'Malaysia Visa Assistance | Buddy Journey Travel',
      description:
        'Enquire with Buddy Journey Travel for Malaysia visa and travel authorization assistance.',
      keywords: [
        'Malaysia visa assistance',
        'Malaysia travel authorization',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/malaysia-skyline.webp',
    },
  },
  {
    slug: 'singapore',
    title: 'Singapore Visa Assistance',
    destinationName: 'Singapore',
    flagCode: 'SG',
    routePath: '/visa-services/singapore',
    serviceCategory: 'Tourist Visa Assistance',
    filterCategory: 'Visa Assistance',
    shortDescription:
      'Discuss Singapore tourist visa and arrival declaration assistance for holidays or cruise departures.',
    heroImage: '/images/travel/singapore-skyline.webp',
    heroAlt: 'Singapore Marina Bay skyline representing Singapore visa assistance',
    overview:
      'Planning a Singapore city holiday or cruise departure? Connect with Buddy Journey Travel to discuss Singapore tourist visa assistance and applicable arrival declaration steps.',
    authorizationInfo: [
      'Singapore entry visa requirements and digital arrival card rules depend on passport nationality, travel history and Singapore Immigration & Checkpoints Authority policies.',
      'If you are combining Singapore with a cruise voyage, share those details with our team so we can discuss single or multiple-entry planning considerations.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/singapore',
    relatedHolidayName: 'Singapore Holidays',
    faqs: [
      {
        question: 'Should I mention cruise travel when enquiring about a Singapore visa?',
        answer:
          'Yes. If your itinerary includes embarking or disembarking a cruise in Singapore, inform our team so we can consider re-entry needs during guidance.',
      },
    ],
    seo: {
      title: 'Singapore Visa Assistance | Buddy Journey Travel',
      description:
        'Enquire for Singapore tourist visa assistance and travel guidance with Buddy Journey Travel.',
      keywords: [
        'Singapore visa assistance',
        'Singapore tourist visa enquiry',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/singapore-skyline.webp',
    },
  },
  {
    slug: 'cambodia',
    title: 'Cambodia Visa',
    destinationName: 'Cambodia',
    flagCode: 'KH',
    routePath: '/visa-services/cambodia',
    serviceCategory: 'Electronic Visa & Travel Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Enquire about Cambodia tourist visa and electronic travel authorization assistance.',
    heroImage: '/images/travel/thailand-bangkok.webp',
    heroAlt: 'Southeast Asian heritage architecture backdrop for Cambodia visa assistance',
    overview:
      'Preparing for a journey to Cambodia? Connect with Buddy Journey Travel to discuss applicable tourist visa and electronic authorization pathways based on your travel purpose and entry port.',
    authorizationInfo: [
      'Cambodia provides electronic and consular entry options subject to nationality, port of entry and current Cambodian immigration directives.',
      'Submit an enquiry with your travel dates and nationality to verify the appropriate application channel.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    faqs: [
      {
        question: 'Can I enquire about both Cambodia and Vietnam visas together?',
        answer:
          'Yes. Mention multi-country travel in the Additional Requirements field of our visa enquiry form.',
      },
    ],
    seo: {
      title: 'Cambodia Visa Assistance | Buddy Journey Travel',
      description:
        'Connect with Buddy Journey Travel to enquire about Cambodia visa and travel authorization assistance.',
      keywords: ['Cambodia visa assistance', 'Cambodia travel authorization', 'Buddy Journey Travel'],
    },
  },
  {
    slug: 'oman',
    title: 'Oman Visa',
    destinationName: 'Oman',
    flagCode: 'OM',
    routePath: '/visa-services/oman',
    serviceCategory: 'Electronic Visa & Travel Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Discuss Oman visa and electronic travel authorization requirements for tourism or family visits.',
    heroImage: '/images/travel/dubai-desert.webp',
    heroAlt: 'Arabian Peninsula desert dunes representing Oman visa assistance',
    overview:
      'Travelling to Oman? Buddy Journey Travel helps you understand applicable Oman visa categories and electronic authorization options based on your passport and residency profile.',
    authorizationInfo: [
      'Oman visa eligibility depends on passport nationality, existing residence permits and travel purpose under Royal Oman Police immigration guidelines.',
      'Reach out with your passport nationality and residence country to discuss current eligibility and requirements.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    faqs: [
      {
        question: 'Does country of residence affect Oman visa options?',
        answer:
          'Yes, for certain nationalities, holding valid residence permits in specific regions can influence applicable categories. Share your residence details in the enquiry form.',
      },
    ],
    seo: {
      title: 'Oman Visa Assistance | Buddy Journey Travel',
      description:
        'Discuss Oman visa and electronic authorization assistance enquiries with Buddy Journey Travel.',
      keywords: ['Oman visa assistance', 'Oman e-visa enquiry', 'Buddy Journey Travel'],
    },
  },
  {
    slug: 'georgia',
    title: 'Georgia Visa',
    destinationName: 'Georgia',
    flagCode: 'GE',
    routePath: '/visa-services/georgia',
    serviceCategory: 'Electronic Visa & Travel Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Get assistance exploring Georgia visa and electronic travel authorization criteria.',
    heroImage: '/images/travel/georgia.webp',
    heroAlt: 'Gergeti Trinity Church beneath snow-capped Caucasus peaks in Georgia',
    overview:
      'Planning a trip to Georgia? Connect with Buddy Journey Travel to discuss Georgia visa rules, electronic visa eligibility or valid third-country visa exemptions applicable to your travel profile.',
    authorizationInfo: [
      'Entry rules for Georgia vary considerably by passport nationality as well as existing visas or residence permits held by the traveller.',
      'Our team helps review applicable options and directs you to verify requirements against official Georgian immigration rules.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/georgia',
    relatedHolidayName: 'Georgia Holidays',
    faqs: [
      {
        question: 'Why do Georgia visa requirements differ depending on existing visas?',
        answer:
          'Georgian authorities maintain specific entry rules tied to passport nationality and certain valid foreign visas or residence permits. Always verify current criteria prior to travel.',
      },
    ],
    seo: {
      title: 'Georgia Visa Assistance | Buddy Journey Travel',
      description:
        'Enquire about Georgia visa and travel authorization assistance with Buddy Journey Travel.',
      keywords: ['Georgia visa assistance', 'Georgia travel authorization', 'Buddy Journey Travel'],
    },
  },
  {
    slug: 'armenia',
    title: 'Armenia Visa',
    destinationName: 'Armenia',
    flagCode: 'AM',
    routePath: '/visa-services/armenia',
    serviceCategory: 'Electronic Visa & Travel Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Connect with our team to discuss Armenia electronic visa and tourist entry requirements.',
    heroImage: '/images/travel/armenia.webp',
    heroAlt: 'Khor Virap monastery and Mount Ararat representing Armenia visa assistance',
    overview:
      'Heading to Armenia? Buddy Journey Travel assists travellers in discussing Armenia visa categories, electronic visa options and required preparation steps based on nationality.',
    authorizationInfo: [
      'Armenia offers visa-free, electronic visa or diplomatic channels depending on your citizenship and official Ministry of Foreign Affairs policies.',
      'Contact our visa desk with your travel schedule to review current application steps.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/armenia',
    relatedHolidayName: 'Armenia Holidays',
    faqs: [
      {
        question: 'Can I enquire about combining Georgia and Armenia travel?',
        answer:
          'Yes. Share your combined Caucasus itinerary plans when submitting your visa enquiry so we can discuss entry considerations for both destinations.',
      },
    ],
    seo: {
      title: 'Armenia Visa Assistance | Buddy Journey Travel',
      description:
        'Connect with Buddy Journey Travel for Armenia visa and electronic travel authorization assistance.',
      keywords: ['Armenia visa assistance', 'Armenia e-visa enquiry', 'Buddy Journey Travel'],
    },
  },
  {
    slug: 'zambia',
    title: 'Zambia Visa',
    destinationName: 'Zambia',
    flagCode: 'ZM',
    routePath: '/visa-services/zambia',
    serviceCategory: 'Electronic Visa & Travel Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Discuss Zambia tourist or business visa and electronic travel authorization assistance.',
    heroImage: '/images/travel/service-visa.webp',
    heroAlt: 'Travel documentation representing Zambia visa assistance',
    overview:
      'Planning an international journey to Zambia? Connect with Buddy Journey Travel to discuss applicable tourist, business or transit visa assistance according to your passport nationality.',
    authorizationInfo: [
      'Zambia’s entry authorization options—including electronic visa portals or port procedures—depend on nationality, purpose of visit and current Zambian Department of Immigration regulations.',
      'Share your itinerary and passport nationality so our team can walk you through the enquiry process.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    faqs: [
      {
        question: 'Does travel purpose affect Zambia visa requirements?',
        answer:
          'Yes. Tourism, business and family visits each follow distinct supporting document expectations set by immigration authorities.',
      },
    ],
    seo: {
      title: 'Zambia Visa Assistance | Buddy Journey Travel',
      description:
        'Enquire about Zambia visa and travel authorization assistance with Buddy Journey Travel.',
      keywords: ['Zambia visa assistance', 'Zambia e-visa enquiry', 'Buddy Journey Travel'],
    },
  },
  {
    slug: 'kazakhstan',
    title: 'Kazakhstan Visa',
    destinationName: 'Kazakhstan',
    flagCode: 'KZ',
    routePath: '/visa-services/kazakhstan',
    serviceCategory: 'Visa & Travel Authorization Assistance',
    filterCategory: 'Visa Assistance',
    shortDescription:
      'Enquire about Kazakhstan visa rules, visa-free eligibility or electronic visa assistance.',
    heroImage: '/images/travel/almaty-kazakhstan.webp',
    heroAlt: 'Big Almaty Lake and mountains representing Kazakhstan visa assistance',
    overview:
      'Exploring travel to Kazakhstan? Buddy Journey Travel helps clarify whether your passport requires a visa, qualifies for electronic visa channels or falls under current visa-exemption rules.',
    authorizationInfo: [
      'Kazakhstan immigration frameworks distinguish between visa-exempt passports, electronic visa channels and embassy-issued visas.',
      'Reach out with your passport nationality and travel dates so we can discuss current requirements.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/almaty-kazakhstan',
    relatedHolidayName: 'Almaty, Kazakhstan Holidays',
    faqs: [
      {
        question: 'Does Kazakhstan require an invitation or specific registration depending on passport?',
        answer:
          'Depending on passport nationality and visa category, additional supporting items may apply under Kazakh regulations. Our team advises checking exact official rules for your nationality.',
      },
    ],
    seo: {
      title: 'Kazakhstan Visa Assistance | Buddy Journey Travel',
      description:
        'Discuss Kazakhstan visa and travel authorization assistance enquiries with Buddy Journey Travel.',
      keywords: ['Kazakhstan visa assistance', 'Kazakhstan visa enquiry', 'Buddy Journey Travel'],
    },
  },
  {
    slug: 'china',
    title: 'China Visa Assistance',
    destinationName: 'China',
    flagCode: 'CN',
    routePath: '/visa-services/china',
    serviceCategory: 'General Visa Assistance',
    filterCategory: 'Visa Assistance',
    shortDescription:
      'Discuss China tourist or business visa assistance and application centre preparation steps.',
    heroImage: '/images/travel/service-visa.webp',
    heroAlt: 'International passport and boarding documents for China visa assistance',
    overview:
      'Preparing for travel to mainland China? Connect with Buddy Journey Travel to discuss general visa assistance, documentation readiness and appointment procedures applicable to your travel purpose.',
    authorizationInfo: [
      'China visa applications typically depend on travel purpose, applicant nationality, country of residence and current embassy or visa centre requirements.',
      'Note that mainland China visa rules differ from Hong Kong and Macau entry regulations.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    faqs: [
      {
        question: 'Is a mainland China visa handled differently from Hong Kong or Macau?',
        answer:
          'Yes. Mainland China, Hong Kong and Macau operate separate immigration and pre-arrival regimes. Always verify entry permissions separately for each territory you plan to visit.',
      },
    ],
    seo: {
      title: 'China Visa Assistance | Buddy Journey Travel',
      description:
        'Connect with Buddy Journey Travel for China tourist and business visa assistance enquiries.',
      keywords: ['China visa assistance', 'China tourist visa enquiry', 'Buddy Journey Travel'],
    },
  },
  {
    slug: 'hong-kong',
    title: 'Hong Kong Pre-Immigration Assistance',
    destinationName: 'Hong Kong',
    flagCode: 'HK',
    routePath: '/visa-services/hong-kong',
    serviceCategory: 'Pre-Arrival Registration Assistance',
    filterCategory: 'Pre-Arrival Assistance',
    shortDescription:
      'Connect with our team to discuss applicable Hong Kong pre-arrival registration and entry requirements.',
    heroImage: '/images/travel/singapore-sentosa.webp',
    heroAlt: 'Harbourfront skyline representing Hong Kong pre-immigration assistance',
    overview:
      'Planning to visit Hong Kong? Connect with our team to discuss applicable pre-arrival registration (PAR) and immigration requirements relevant to your passport nationality and itinerary.',
    authorizationInfo: [
      'Certain passport holders require Pre-Arrival Registration (PAR) or a prior visa before travelling to Hong Kong SAR, while others may have distinct immigration pathways.',
      'Buddy Journey Travel assists you in understanding which pre-immigration step applies to your passport and trip details.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    faqs: [
      {
        question: 'Is Hong Kong Pre-Arrival Registration the same as an e-visa?',
        answer:
          'No. Pre-Arrival Registration is a specific pre-immigration registration mechanism for eligible travellers, distinct from a traditional visa. Final entry clearance rests with Hong Kong Immigration.',
      },
    ],
    seo: {
      title: 'Hong Kong Pre-Immigration & PAR Assistance | Buddy Journey Travel',
      description:
        'Discuss Hong Kong pre-arrival registration and immigration requirement assistance with Buddy Journey Travel.',
      keywords: [
        'Hong Kong pre-immigration assistance',
        'Hong Kong PAR assistance',
        'Buddy Journey Travel',
      ],
    },
  },
  {
    slug: 'macau',
    title: 'Macau Pre-Immigration Assistance',
    destinationName: 'Macau',
    flagCode: 'MO',
    routePath: '/visa-services/macau',
    serviceCategory: 'Pre-Arrival & Immigration Assistance',
    filterCategory: 'Pre-Arrival Assistance',
    shortDescription:
      'Discuss applicable Macau pre-immigration authorization and entry rules before your trip.',
    heroImage: '/images/travel/singapore-sentosa.webp',
    heroAlt: 'Waterfront harbour skyline representing Macau pre-immigration assistance',
    overview:
      'Travelling to Macau SAR—either independently or alongside Hong Kong? Connect with our team to discuss applicable pre-immigration procedures and entry requirements based on your passport.',
    authorizationInfo: [
      'Macau SAR maintains its own immigration entry rules, pre-authorization categories and passport-specific requirements separate from mainland China and Hong Kong.',
      'Share your planned route and nationality so we can discuss current entry preparation.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    faqs: [
      {
        question: 'If I am visiting both Hong Kong and Macau, do I need separate entry checks?',
        answer:
          'Yes. Hong Kong and Macau have separate immigration controls. Discussing your full multi-stop route with our team helps clarify requirements for each crossing.',
      },
    ],
    seo: {
      title: 'Macau Pre-Immigration Assistance | Buddy Journey Travel',
      description:
        'Enquire with Buddy Journey Travel regarding Macau pre-immigration and travel authorization requirements.',
      keywords: [
        'Macau pre-immigration assistance',
        'Macau entry assistance',
        'Buddy Journey Travel',
      ],
    },
  },
  {
    slug: 'maldives',
    title: 'Maldives Pre-Immigration Assistance',
    destinationName: 'Maldives',
    flagCode: 'MV',
    routePath: '/visa-services/maldives',
    serviceCategory: 'Immigration Declaration Assistance',
    filterCategory: 'Pre-Arrival Assistance',
    shortDescription:
      'Get assistance understanding applicable Maldives pre-arrival travel declaration requirements.',
    heroImage: '/images/travel/maldives.webp',
    heroAlt: 'Turquoise coral lagoon and villas representing Maldives assistance',
    overview:
      'Preparing for a Maldives island getaway? Get assistance understanding applicable pre-arrival traveller declaration requirements and current arrival guidelines prior to boarding.',
    authorizationInfo: [
      'The Maldives enforces mandatory pre-arrival traveller declaration steps alongside standard entry requirements determined by Maldives Immigration.',
      'Connect with Buddy Journey Travel for clear guidance on preparing your pre-arrival declaration ahead of departure.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/maldives',
    relatedHolidayName: 'Maldives Holidays',
    faqs: [
      {
        question: 'Why does Maldives require pre-arrival assistance rather than a traditional e-visa?',
        answer:
          'Depending on official Maldives Immigration protocols, travellers complete a digital traveller declaration prior to arrival while entry clearance is granted upon arrival by immigration officers.',
      },
    ],
    seo: {
      title: 'Maldives Pre-Immigration & Declaration Assistance | Buddy Journey Travel',
      description:
        'Get guidance on Maldives pre-arrival traveller declaration and immigration assistance with Buddy Journey Travel.',
      keywords: [
        'Maldives pre-immigration assistance',
        'Maldives traveller declaration help',
        'Buddy Journey Travel',
      ],
    },
  },
  {
    slug: 'azerbaijan',
    title: 'Azerbaijan Visa Assistance',
    destinationName: 'Azerbaijan (Baku)',
    flagCode: 'AZ',
    routePath: '/visa-services/azerbaijan',
    serviceCategory: 'Electronic Visa & Travel Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Discuss Azerbaijan electronic visa and entry authorization requirements for trips to Baku.',
    heroImage: '/images/travel/baku-azerbaijan.webp',
    heroAlt: 'Flame Towers in Baku representing Azerbaijan visa assistance',
    overview:
      'Planning a journey to Baku and Azerbaijan? Connect with Buddy Journey Travel to discuss electronic visa eligibility and current entry guidance applicable to your nationality.',
    authorizationInfo: [
      'Azerbaijan offers electronic travel authorization channels for eligible passport holders alongside embassy pathways depending on nationality and travel purpose.',
      'Reach out with your passport nationality and planned travel dates to confirm current procedures before applying.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/baku-azerbaijan',
    relatedHolidayName: 'Baku, Azerbaijan Holidays',
    faqs: [
      {
        question: 'Do all nationalities qualify for the same Azerbaijan visa process?',
        answer:
          'No. Electronic visa eligibility and diplomatic application rules depend on passport nationality and current Azerbaijani regulations.',
      },
    ],
    seo: {
      title: 'Azerbaijan & Baku Visa Assistance | Buddy Journey Travel',
      description:
        'Enquire with Buddy Journey Travel for Azerbaijan and Baku visa and travel authorization assistance.',
      keywords: ['Azerbaijan visa assistance', 'Baku visa enquiry', 'Buddy Journey Travel'],
      ogImage: '/images/travel/baku-azerbaijan.webp',
    },
  },
  {
    slug: 'uzbekistan',
    title: 'Uzbekistan Visa Assistance',
    destinationName: 'Uzbekistan',
    flagCode: 'UZ',
    routePath: '/visa-services/uzbekistan',
    serviceCategory: 'Electronic Visa & Travel Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Connect with our team to check Uzbekistan electronic visa or exemption rules for your passport.',
    heroImage: '/images/travel/uzbekistan.webp',
    heroAlt: 'Registan Square in Samarkand representing Uzbekistan visa assistance',
    overview:
      'Preparing to visit Tashkent, Samarkand or Bukhara? Connect with Buddy Journey Travel to discuss Uzbekistan electronic visa eligibility, visa exemptions or required entry steps based on nationality.',
    authorizationInfo: [
      'Uzbekistan maintains both visa-free regimes for select countries and electronic visa pathways subject to passport nationality and age/travel categories.',
      'Share your passport nationality and intended dates so our visa desk can walk you through current official steps.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/uzbekistan',
    relatedHolidayName: 'Uzbekistan Holidays',
    faqs: [
      {
        question: 'Can I enquire about multi-city Central Asia visas like Kazakhstan and Uzbekistan?',
        answer:
          'Yes. Mention multi-country travel across Almaty and Uzbekistan in the Additional Requirements field when submitting your enquiry.',
      },
    ],
    seo: {
      title: 'Uzbekistan Visa Assistance | Buddy Journey Travel',
      description:
        'Discuss Uzbekistan electronic visa and travel authorization assistance with Buddy Journey Travel.',
      keywords: ['Uzbekistan visa assistance', 'Uzbekistan e-visa enquiry', 'Buddy Journey Travel'],
      ogImage: '/images/travel/uzbekistan.webp',
    },
  },
  {
    slug: 'mauritius',
    title: 'Mauritius Pre-Immigration Assistance',
    destinationName: 'Mauritius',
    flagCode: 'MU',
    routePath: '/visa-services/mauritius',
    serviceCategory: 'Pre-Arrival & Entry Assistance',
    filterCategory: 'Pre-Arrival Assistance',
    shortDescription:
      'Get clarity on Mauritius entry requirements and digital travel declaration steps prior to departure.',
    heroImage: '/images/travel/mauritius.webp',
    heroAlt: 'Le Morne coastal lagoon representing Mauritius travel assistance',
    overview:
      'Heading to Mauritius? Connect with Buddy Journey Travel to discuss applicable pre-arrival traveller declaration requirements and entry guidelines based on your passport nationality.',
    authorizationInfo: [
      'Mauritius entry procedures vary by passport nationality and may involve pre-arrival digital travel declarations alongside standard arrival clearance checks.',
      'Contact our team before your departure to verify current preparation steps.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/mauritius',
    relatedHolidayName: 'Mauritius Holidays',
    faqs: [
      {
        question: 'Is Mauritius entry permission guaranteed before arrival?',
        answer:
          'No. All final entry clearance and permitted stay conditions are determined by Mauritian immigration authorities upon arrival.',
      },
    ],
    seo: {
      title: 'Mauritius Pre-Immigration Assistance | Buddy Journey Travel',
      description:
        'Connect with Buddy Journey Travel for Mauritius pre-arrival declaration and travel entry guidance.',
      keywords: ['Mauritius pre-immigration assistance', 'Mauritius entry help', 'Buddy Journey Travel'],
      ogImage: '/images/travel/mauritius.webp',
    },
  },
  {
    slug: 'indonesia',
    title: 'Indonesia Visa Assistance',
    destinationName: 'Indonesia (Bali)',
    flagCode: 'ID',
    routePath: '/visa-services/indonesia',
    serviceCategory: 'Electronic Visa-on-Arrival & Entry Assistance',
    filterCategory: 'Electronic Visa Assistance',
    shortDescription:
      'Discuss Indonesia electronic visa-on-arrival (eVOA) and digital arrival declaration steps for Bali trips.',
    heroImage: '/images/travel/indonesia.webp',
    heroAlt: 'Pura Ulun Danu Bratan temple representing Indonesia visa assistance',
    overview:
      'Planning a trip to Bali or wider Indonesia? Connect with Buddy Journey Travel to discuss electronic visa-on-arrival (eVOA) availability, entry exemptions and digital arrival card guidance relevant to your nationality.',
    authorizationInfo: [
      'Indonesia entry authorizations—including eVOA, visa-free channels or visitor visas—depend on passport nationality, arrival airport and current Indonesian Directorate General of Immigration regulations.',
      'Reach out with your passport nationality and planned travel dates to confirm current preparation steps.',
    ],
    enquiryProcess: DEFAULT_ENQUIRY_PROCESS,
    importantConsiderations: DEFAULT_CONSIDERATIONS,
    relatedHolidayPath: '/holidays/indonesia',
    relatedHolidayName: 'Indonesia Holidays',
    faqs: [
      {
        question: 'Can Buddy Journey Travel clarify Indonesia eVOA and customs arrival declarations?',
        answer:
          'Yes. Share your passport nationality and intended arrival airport so our team can discuss applicable eVOA or entry declaration steps under current official rules.',
      },
    ],
    seo: {
      title: 'Indonesia & Bali Visa Assistance | Buddy Journey Travel',
      description:
        'Enquire with Buddy Journey Travel for Indonesia and Bali eVOA and travel authorization assistance.',
      keywords: ['Indonesia visa assistance', 'Bali eVOA enquiry', 'Buddy Journey Travel'],
      ogImage: '/images/travel/indonesia.webp',
    },
  },
];

export function getVisaServiceBySlug(slug: string): VisaServiceConfig | undefined {
  return VISA_SERVICES.find((item) => item.slug === slug);
}
