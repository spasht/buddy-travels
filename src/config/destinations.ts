import type { DestinationConfig, GalleryImage } from '../types';

export const HOLIDAY_DESTINATIONS: DestinationConfig[] = [
  {
    slug: 'dubai',
    name: 'Dubai',
    countryName: 'United Arab Emirates',
    flagCode: 'AE',
    routePath: '/holidays/dubai',
    cardDescription:
      'Discover iconic skylines, desert adventures, shopping experiences and modern attractions in Dubai.',
    heroSubtitle:
      'Explore iconic skylines, golden desert dunes, waterfront promenades and world-renowned modern attractions.',
    heroImage: '/images/travel/dubai-skyline.webp',
    heroAlt: 'Panoramic view of the Dubai skyline and Burj Khalifa at golden hour',
    cardImage: '/images/travel/dubai-skyline.webp',
    cardAlt: 'Burj Khalifa and Downtown Dubai modern skyline at dusk',
    overview: [
      'Dubai blends futuristic architecture, tranquil desert landscapes, vibrant shopping districts and scenic waterfront promenades into one unforgettable international travel destination.',
      'Whether you are planning a family holiday, a romantic getaway or a customized group itinerary, Buddy Journey Travel helps you explore Dubai travel options aligned with your preferred travel dates, comfort preferences and budget.',
    ],
    popularAttractions: [
      {
        title: 'Burj Khalifa & Downtown Skyline',
        description:
          'Admire architectural landmarks and sweeping city views across Downtown Dubai and its bustling boulevards.',
      },
      {
        title: 'Dubai Marina Waterfront',
        description:
          'Enjoy scenic canal walkways, waterfront dining districts and panoramic coastal skyline perspectives.',
      },
      {
        title: 'Arabian Desert Landscapes',
        description:
          'Experience tranquil sunset dunes, desert camps and cultural Arabian hospitality away from the city skyline.',
      },
      {
        title: 'Shopping & Modern Attractions',
        description:
          'Explore renowned shopping avenues, family entertainment zones and cultural heritage districts.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/dubai-skyline.webp',
        alt: 'Dubai skyline featuring the Burj Khalifa at twilight',
        caption: 'Burj Khalifa & Downtown Dubai Skyline',
      },
      {
        src: '/images/travel/dubai-marina.webp',
        alt: 'Dubai Marina waterfront high-rise towers overlooking blue water',
        caption: 'Dubai Marina Waterfront',
      },
      {
        src: '/images/travel/dubai-desert.webp',
        alt: 'Golden sand dunes in the Dubai desert',
        caption: 'Arabian Desert Dunes',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Thoughtfully paced travel plans combining family-friendly city attractions, waterfront walks and desert experiences.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Scenic sunset skyline views, waterfront dining atmospheres and relaxed resort-style stays.',
      },
      {
        title: 'City Exploration',
        description:
          'Discover iconic landmarks, cultural souks, modern architectural marvels and cosmopolitan neighborhoods.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Tailor your stay duration, flight preferences and sightseeing pace directly with our travel desk.',
      },
    ],
    relatedVisaSlug: 'dubai',
    faqs: [
      {
        question: 'Can Buddy Journey Travel customize my Dubai holiday enquiry?',
        answer:
          'Yes. Share your preferred travel dates, departure city, number of travellers and preferences so our team can discuss customized Dubai travel options with you.',
      },
      {
        question: 'Do you also assist with Dubai Tourist Visa enquiries?',
        answer:
          'Yes. Buddy Journey Travel offers dedicated Dubai Tourist Visa assistance enquiries. Requirements depend on passport nationality, travel purpose and current regulations.',
      },
      {
        question: 'Are flights and hotel bookings available as part of the enquiry?',
        answer:
          'Yes. You can enquire for flights, hotel accommodation or a combined customized holiday plan through our WhatsApp desk or enquiry forms.',
      },
    ],
    seo: {
      title: 'Dubai Holiday Packages & Travel Enquiries | Buddy Journey Travel',
      description:
        'Explore customized Dubai holiday enquiries, Burj Khalifa, Dubai Marina and desert experiences along with Dubai tourist visa assistance at Buddy Journey Travel.',
      keywords: [
        'Dubai holiday packages',
        'Dubai tour enquiry',
        'Dubai tourist visa assistance',
        'Customized Dubai trip',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/dubai-skyline.webp',
    },
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    countryName: 'Vietnam',
    flagCode: 'VN',
    routePath: '/holidays/vietnam',
    cardDescription:
      'Explore breathtaking landscapes, vibrant cities, cultural experiences and beautiful coastal destinations.',
    heroSubtitle:
      'Journey through emerald limestone bays, lantern-lit heritage towns, bustling cityscapes and serene coastal scenery.',
    heroImage: '/images/travel/vietnam-halong.webp',
    heroAlt: 'Limestone islands and boats across the emerald waters of Ha Long Bay, Vietnam',
    cardImage: '/images/travel/vietnam-halong.webp',
    cardAlt: 'Ha Long Bay coastal karsts and traditional boats in Vietnam',
    overview: [
      'From the dramatic limestone seascapes of Ha Long Bay to the lantern-lit riverside streets of Hoi An and the dynamic energy of Vietnam’s historic cities, Vietnam offers a deeply rewarding blend of nature, heritage and culinary culture.',
      'Buddy Journey Travel assists travellers with customized Vietnam holiday enquiries, flight coordination, accommodation options and Vietnam visa assistance.',
    ],
    popularAttractions: [
      {
        title: 'Ha Long Bay',
        description:
          'Marvel at thousands of emerald limestone karsts rising above serene coastal waters.',
      },
      {
        title: 'Hoi An Ancient Town',
        description:
          'Stroll beside lantern-lit riverfront alleys, heritage architecture and bustling night markets.',
      },
      {
        title: 'Scenic City Skylines & Heritage Quarters',
        description:
          'Experience the contrast of tree-lined boulevards, lakeside landmarks and modern Vietnamese cityscapes.',
      },
      {
        title: 'Coastal & Countryside Landscapes',
        description:
          'Discover tranquil bays, lush valleys and authentic cultural traditions across northern, central and southern regions.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/vietnam-halong.webp',
        alt: 'Ha Long Bay limestone peaks and boats on calm turquoise water',
        caption: 'Ha Long Bay Coastal Karsts',
      },
      {
        src: '/images/travel/vietnam-hoian.webp',
        alt: 'Glowing lanterns and boats on the river in Hoi An at dusk',
        caption: 'Hoi An Lantern Riverfront',
      },
      {
        src: '/images/travel/vietnam-city.webp',
        alt: 'Vibrant Vietnamese city skyline at sunset with mountain backdrop',
        caption: 'Vietnamese Cityscape at Dusk',
      },
    ],
    experienceCategories: [
      {
        title: 'City Exploration',
        description:
          'Balance historic cultural districts, local markets and modern urban comforts.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Evening riverfront lanterns, scenic bay views and tranquil boutique coastal escapes.',
      },
      {
        title: 'Group Travel',
        description:
          'Coordinated travel planning for families, friends and multi-city group journeys.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Flexible travel pacing tailored around your preferred regions, dates and comfort level.',
      },
    ],
    relatedVisaSlug: 'vietnam',
    faqs: [
      {
        question: 'Can I enquire about multi-region travel across Vietnam?',
        answer:
          'Yes. Share which Vietnamese regions interest you—such as coastal bays, central heritage towns or vibrant cities—and our team will discuss suitable travel options.',
      },
      {
        question: 'Does Buddy Journey Travel help with Vietnam visa enquiries?',
        answer:
          'Yes. Visit our Vietnam Visa Assistance page or submit an enquiry to discuss applicable visa and travel authorization requirements.',
      },
    ],
    seo: {
      title: 'Vietnam Tour Packages & Travel Enquiries | Buddy Journey Travel',
      description:
        'Plan customized Vietnam holiday enquiries featuring Ha Long Bay, Hoi An and scenic cities, plus Vietnam visa assistance with Buddy Journey Travel.',
      keywords: [
        'Vietnam tour packages',
        'Ha Long Bay holiday enquiry',
        'Vietnam visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/vietnam-halong.webp',
    },
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    countryName: 'Thailand',
    flagCode: 'TH',
    routePath: '/holidays/thailand',
    cardDescription:
      'Experience tropical islands, vibrant city life, beautiful beaches and Thailand’s rich culture.',
    heroSubtitle:
      'Unwind on crystal-clear tropical shores, admire limestone cliffs and explore Thailand’s iconic temples and vibrant cities.',
    heroImage: '/images/travel/thailand-beach.webp',
    heroAlt: 'Turquoise lagoon and limestone cliffs with longtail boats in southern Thailand',
    cardImage: '/images/travel/thailand-beach.webp',
    cardAlt: 'Turquoise waters and limestone cliffs in Thailand',
    overview: [
      'Thailand captivates international travellers with its dramatic Andaman limestone cliffs, serene tropical islands, ornate riverside temples and energetic urban centres.',
      'Whether you envision beach relaxation in Phuket or Krabi, cultural discovery in Bangkok or a blended island-and-city journey, Buddy Journey Travel prepares tailored holiday enquiries around your travel style.',
    ],
    popularAttractions: [
      {
        title: 'Phuket Coastlines & Bays',
        description:
          'Enjoy tropical sandy coves, coastal viewpoints and laid-back island hospitality.',
      },
      {
        title: 'Krabi & Andaman Limestone Cliffs',
        description:
          'Explore dramatic karst bays, emerald lagoons and scenic island shorelines.',
      },
      {
        title: 'Bangkok City & Riverfront Heritage',
        description:
          'Discover bustling markets, contemporary skyline districts and ornate cultural landmarks.',
      },
      {
        title: 'Tropical Beach Escapes',
        description:
          'Relax alongside warm turquoise waters ideal for families, couples and group holidays.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/thailand-beach.webp',
        alt: 'Boats floating on turquoise lagoon surrounded by limestone cliffs in Thailand',
        caption: 'Andaman Turquoise Lagoon',
      },
      {
        src: '/images/travel/thailand-island.webp',
        alt: 'Coastal beach bay and towering cliffs in southern Thailand',
        caption: 'Phuket & Krabi Island Coastline',
      },
      {
        src: '/images/travel/thailand-bangkok.webp',
        alt: 'Modern Bangkok skyline and cityscape under blue skies',
        caption: 'Bangkok Urban Skyline',
      },
    ],
    experienceCategories: [
      {
        title: 'Beach Holidays',
        description:
          'Focus on tropical coastal relaxation, scenic island bays and beachfront resort options.',
      },
      {
        title: 'Family Holidays',
        description:
          'Balanced city-and-beach travel plans suited for travellers of all ages.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Sunset beaches, serene island stays and vibrant city dining experiences.',
      },
      {
        title: 'Group Travel',
        description:
          'Coordinated travel options for friends, celebrations and multi-traveller groups.',
      },
    ],
    relatedVisaSlug: 'thailand',
    faqs: [
      {
        question: 'Can I combine Bangkok with Phuket or Krabi in one enquiry?',
        answer:
          'Yes. Share your preferred cities, islands and trip duration via our customized tour form or WhatsApp desk to discuss combined travel arrangements.',
      },
      {
        question: 'Do you assist with Thailand eVOA and travel authorization queries?',
        answer:
          'Yes. Buddy Journey Travel provides Thailand eVOA and travel authorization assistance enquiries. Applicable requirements depend on nationality and current official policies.',
      },
    ],
    seo: {
      title: 'Thailand Holiday Packages & Beach Enquiries | Buddy Journey Travel',
      description:
        'Explore Thailand holiday enquiries for Phuket, Krabi and Bangkok along with Thailand eVOA assistance from Buddy Journey Travel.',
      keywords: [
        'Thailand holiday packages',
        'Phuket Krabi Bangkok trip',
        'Thailand eVOA assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/thailand-beach.webp',
    },
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    countryName: 'Singapore',
    flagCode: 'SG',
    routePath: '/holidays/singapore',
    cardDescription:
      'Discover futuristic architecture, world-class attractions and memorable city experiences.',
    heroSubtitle:
      'Experience iconic waterfront architecture, lush vertical gardens, family entertainment islands and cosmopolitan culture.',
    heroImage: '/images/travel/singapore-skyline.webp',
    heroAlt: 'Aerial twilight view of Marina Bay Sands and the Singapore city skyline',
    cardImage: '/images/travel/singapore-skyline.webp',
    cardAlt: 'Marina Bay Sands and Singapore waterfront skyline',
    overview: [
      'Singapore effortlessly pairs futuristic waterfront landmarks and verdant botanical domes with vibrant cultural neighborhoods and seamless urban convenience.',
      'From Marina Bay Sands and Gardens by the Bay to Sentosa Island and international cruise departures, Buddy Journey Travel supports your Singapore holiday planning, hotel options, flights and visa assistance.',
    ],
    popularAttractions: [
      {
        title: 'Marina Bay Sands Waterfront',
        description:
          'Admire Singapore’s signature skyline, harbourfront promenades and evening architectural lighting.',
      },
      {
        title: 'Gardens by the Bay',
        description:
          'Explore soaring Supertree Groves, lush conservatory domes and illuminated evening walks.',
      },
      {
        title: 'Sentosa Island',
        description:
          'Discover coastal beaches, family attractions and relaxed island resort settings.',
      },
      {
        title: 'Cultural & Waterfront Districts',
        description:
          'Experience diverse dining, heritage streets and world-class urban attractions across the island city.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/singapore-skyline.webp',
        alt: 'Marina Bay Sands and Singapore waterfront from above',
        caption: 'Marina Bay Waterfront Skyline',
      },
      {
        src: '/images/travel/singapore-gardens.webp',
        alt: 'Illuminated Supertree Grove at Gardens by the Bay in Singapore',
        caption: 'Gardens by the Bay Supertrees',
      },
      {
        src: '/images/travel/singapore-sentosa.webp',
        alt: 'Singapore skyline and waterfront bay at sunset',
        caption: 'Singapore Harbourfront at Dusk',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Ideal urban and island leisure options crafted for memorable family vacations.',
      },
      {
        title: 'City Exploration',
        description:
          'Discover iconic landmarks, botanical wonders and lively culinary districts.',
      },
      {
        title: 'Cruise + City Combinations',
        description:
          'Combine your Singapore stay with cruise travel enquiries departing from Singapore.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Tailor hotel location, flight timing and attractions around your schedule.',
      },
    ],
    relatedVisaSlug: 'singapore',
    faqs: [
      {
        question: 'Can I combine a Singapore city stay with a cruise enquiry?',
        answer:
          'Yes. Many travellers pair Singapore hotel stays with cruise holiday enquiries from Singapore. Reach out to our team to discuss coordinated options.',
      },
      {
        question: 'Do you assist with Singapore visa enquiries?',
        answer:
          'Yes. Connect with our visa desk or visit our Singapore Visa Assistance page to discuss applicable documentation and requirements.',
      },
    ],
    seo: {
      title: 'Singapore Tour Packages & Travel Enquiries | Buddy Journey Travel',
      description:
        'Explore Singapore holiday enquiries including Marina Bay Sands, Gardens by the Bay and Sentosa, plus Singapore visa assistance at Buddy Journey Travel.',
      keywords: [
        'Singapore tour packages',
        'Singapore holiday enquiry',
        'Singapore visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/singapore-skyline.webp',
    },
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    countryName: 'Malaysia',
    flagCode: 'MY',
    routePath: '/holidays/malaysia',
    cardDescription:
      'Experience a beautiful combination of modern cities, cultural attractions and tropical destinations.',
    heroSubtitle:
      'Discover soaring twin skyscrapers, highland vistas, tropical island beaches and rich multicultural heritage.',
    heroImage: '/images/travel/malaysia-skyline.webp',
    heroAlt: 'Illuminated Petronas Twin Towers and Kuala Lumpur city skyline at dusk',
    cardImage: '/images/travel/malaysia-skyline.webp',
    cardAlt: 'Petronas Twin Towers in Kuala Lumpur, Malaysia',
    overview: [
      'Malaysia brings together gleaming metropolitan skylines, rich multicultural traditions, lush highland landscapes and tranquil tropical islands such as Langkawi.',
      'Buddy Journey Travel assists travellers in discussing customized Malaysia holiday plans, airline tickets, accommodation bookings and travel authorization requirements.',
    ],
    popularAttractions: [
      {
        title: 'Petronas Twin Towers & Kuala Lumpur',
        description:
          'Experience Malaysia’s bustling capital skyline, cultural landmarks and modern city districts.',
      },
      {
        title: 'Langkawi Island & Beaches',
        description:
          'Unwind along palm-lined shores, emerald coves and serene island sunsets.',
      },
      {
        title: 'SkyBridge & Tropical Rainforest Views',
        description:
          'Take in panoramic mountain canopies and dramatic island coastlines from elevated viewpoints.',
      },
      {
        title: 'Cultural & Culinary Heritage',
        description:
          'Explore vibrant street markets, historic architecture and diverse local hospitality.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/malaysia-skyline.webp',
        alt: 'Petronas Twin Towers glowing against the twilight Kuala Lumpur skyline',
        caption: 'Petronas Twin Towers, Kuala Lumpur',
      },
      {
        src: '/images/travel/malaysia-langkawi.webp',
        alt: 'Palm-fringed tropical beach at sunset in Langkawi, Malaysia',
        caption: 'Langkawi Sunset Beach',
      },
      {
        src: '/images/travel/malaysia-coast.webp',
        alt: 'Scenic elevated skybridge overlooking tropical mountain rainforest in Langkawi',
        caption: 'Langkawi Tropical Highlands',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Blend exciting city sights with gentle tropical island relaxation.',
      },
      {
        title: 'Beach Holidays',
        description:
          'Escape to Langkawi’s serene coastlines and palm-lined resorts.',
      },
      {
        title: 'City Exploration',
        description:
          'Discover Kuala Lumpur’s iconic skyline, dining quarters and heritage sights.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Customize travel pace, multi-destination combinations and stays.',
      },
    ],
    relatedVisaSlug: 'malaysia',
    faqs: [
      {
        question: 'Can I enquire about combining Malaysia and Singapore in one trip?',
        answer:
          'Yes. Multi-destination enquiries across Malaysia and Singapore are welcome via our customized tour enquiry form.',
      },
      {
        question: 'Do you provide Malaysia visa & travel authorization assistance?',
        answer:
          'Yes. Contact our visa desk to understand current entry, pre-arrival or visa requirements applicable to your nationality.',
      },
    ],
    seo: {
      title: 'Malaysia Holiday Packages & Travel Enquiries | Buddy Journey Travel',
      description:
        'Explore Malaysia holiday enquiries featuring Kuala Lumpur, Petronas Twin Towers and Langkawi along with visa assistance at Buddy Journey Travel.',
      keywords: [
        'Malaysia holiday packages',
        'Kuala Lumpur Langkawi trip',
        'Malaysia visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/malaysia-skyline.webp',
    },
  },
  {
    slug: 'genting-cruise-singapore',
    name: 'Genting Cruise Singapore',
    countryName: 'Singapore Waterfront',
    flagCode: 'SG',
    routePath: '/cruises/genting-cruise-singapore',
    isCruise: true,
    cardDescription:
      'Explore cruise holiday enquiries from Singapore and discover a different way to experience international travel.',
    heroSubtitle:
      'Enquire about ocean cruise journeys departing from Singapore with dedicated travel coordination from Buddy Journey Travel.',
    heroImage: '/images/travel/cruise-ocean.webp',
    heroAlt: 'Unbranded luxury cruise ship sailing on deep blue ocean waters at sunset',
    cardImage: '/images/travel/cruise-ocean.webp',
    cardAlt: 'Ocean cruise ship gliding across tranquil blue seas at golden hour',
    overview: [
      'Cruise holidays from Singapore offer a distinctive way to enjoy ocean horizons, onboard leisure and memorable multi-destination travel without constant hotel transfers.',
      'Through Buddy Journey Travel, you can submit cruise holiday enquiries under our Genting Cruise Singapore offering—whether you are planning a family ocean vacation, couple getaway or group celebration.',
    ],
    verificationNotice:
      'Cruise operator availability, branding, active vessels, cabin options and sailing schedules vary over time and are verified directly at the time of your enquiry prior to confirming any booking.',
    popularAttractions: [
      {
        title: 'Ocean Horizon Views',
        description:
          'Experience open-sea sunrises, panoramic deck vistas and tranquil maritime travel.',
      },
      {
        title: 'Singapore Waterfront Embarkation',
        description:
          'Convenient pre-cruise and post-cruise travel coordination connecting your flights and Singapore stay.',
      },
      {
        title: 'Family & Group Cruise Enquiries',
        description:
          'Discuss multi-traveller arrangements suited for families, celebrations and group holidays.',
      },
      {
        title: 'Customized Pre & Post-Cruise Planning',
        description:
          'Combine cruise travel enquiries with Singapore hotel stays, flights and applicable visa guidance.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/cruise-ocean.webp',
        alt: 'Cruise ship sailing across open sapphire waters at sunset',
        caption: 'Open Ocean Cruise Experience',
      },
      {
        src: '/images/travel/cruise-deck.webp',
        alt: 'Ship deck overlooking golden sunset ocean waves',
        caption: 'Sunset Ocean Deck Views',
      },
      {
        src: '/images/travel/singapore-skyline.webp',
        alt: 'Singapore harbourfront and skyline view from the bay',
        caption: 'Singapore Waterfront Embarkation Hub',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Explore multi-generation ocean travel enquiries designed around shared comfort and convenience.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Enjoy sunset ocean horizons and seamless hospitality at sea.',
      },
      {
        title: 'Group Travel',
        description:
          'Coordinated group cruise enquiries for families, milestones and travel companions.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Pair cruise travel enquiries with flights, Singapore accommodations and visa guidance.',
      },
    ],
    relatedVisaSlug: 'singapore',
    faqs: [
      {
        question: 'How do cruise operator details and sailings work for Genting Cruise Singapore?',
        answer:
          'Cruise operators, ship deployments, branding and sailing calendars evolve over time. Our travel desk verifies current operating options, availability and schedules directly when you submit an enquiry.',
      },
      {
        question: 'Can Buddy Journey Travel coordinate flights and Singapore hotels around my cruise?',
        answer:
          'Yes. We can assist with flights to Singapore, pre- or post-cruise hotel enquiries and Singapore visa assistance alongside your cruise enquiry.',
      },
      {
        question: 'Are cabin prices or sailing itineraries confirmed instantly on the website?',
        answer:
          'No. This website serves as an enquiry desk. All cruise options, availability, cabin categories and terms are confirmed after discussing your travel dates and requirements with our team.',
      },
    ],
    seo: {
      title: 'Genting Cruise Singapore Enquiries & Cruise Travel | Buddy Journey Travel',
      description:
        'Explore Genting Cruise Singapore and ocean cruise holiday enquiries from Singapore with Buddy Journey Travel. Discuss dates, group options and coordinated flights.',
      keywords: [
        'Singapore cruise holidays',
        'Genting Cruise Singapore enquiry',
        'Cruise travel Singapore',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/cruise-ocean.webp',
    },
  },
];

export const GALLERY_ITEMS: GalleryImage[] = [
  {
    id: 'gal-dubai-1',
    src: '/images/travel/dubai-skyline.webp',
    alt: 'Burj Khalifa and Downtown Dubai illuminated skyline at twilight',
    title: 'Dubai Skyline & Burj Khalifa',
    category: 'Dubai',
    aspect: 'wide',
  },
  {
    id: 'gal-dubai-2',
    src: '/images/travel/dubai-marina.webp',
    alt: 'Modern high-rise waterfront towers along Dubai Marina',
    title: 'Dubai Marina Waterfront',
    category: 'Dubai',
    aspect: 'square',
  },
  {
    id: 'gal-dubai-3',
    src: '/images/travel/dubai-desert.webp',
    alt: 'Sweeping golden desert dunes in the United Arab Emirates',
    title: 'Dubai Desert Landscapes',
    category: 'Dubai',
    aspect: 'square',
  },
  {
    id: 'gal-vietnam-1',
    src: '/images/travel/vietnam-halong.webp',
    alt: 'Limestone karst islands and boats across Ha Long Bay, Vietnam',
    title: 'Ha Long Bay',
    category: 'Vietnam',
    aspect: 'wide',
  },
  {
    id: 'gal-vietnam-2',
    src: '/images/travel/vietnam-hoian.webp',
    alt: 'Boats and colorful lanterns glowing on the river in Hoi An, Vietnam',
    title: 'Hoi An Lantern River',
    category: 'Vietnam',
    aspect: 'square',
  },
  {
    id: 'gal-vietnam-3',
    src: '/images/travel/vietnam-city.webp',
    alt: 'Vietnamese city skyline framed against distant mountains at dusk',
    title: 'Vietnamese Cityscapes',
    category: 'Vietnam',
    aspect: 'square',
  },
  {
    id: 'gal-thailand-1',
    src: '/images/travel/thailand-beach.webp',
    alt: 'Emerald lagoon and longtail boats surrounded by Thai limestone cliffs',
    title: 'Thailand Tropical Lagoons',
    category: 'Thailand',
    aspect: 'wide',
  },
  {
    id: 'gal-thailand-2',
    src: '/images/travel/thailand-island.webp',
    alt: 'Coastal sandy beach and green cliffs in southern Thailand',
    title: 'Phuket & Krabi Shores',
    category: 'Thailand',
    aspect: 'square',
  },
  {
    id: 'gal-thailand-3',
    src: '/images/travel/thailand-bangkok.webp',
    alt: 'High-rise Bangkok city skyline under clear skies',
    title: 'Bangkok Skyline',
    category: 'Thailand',
    aspect: 'square',
  },
  {
    id: 'gal-singapore-1',
    src: '/images/travel/singapore-skyline.webp',
    alt: 'Aerial view of Marina Bay Sands and Singapore waterfront skyline',
    title: 'Marina Bay & Singapore Skyline',
    category: 'Singapore',
    aspect: 'wide',
  },
  {
    id: 'gal-singapore-2',
    src: '/images/travel/singapore-gardens.webp',
    alt: 'Illuminated Supertree Grove at Gardens by the Bay, Singapore',
    title: 'Gardens by the Bay',
    category: 'Singapore',
    aspect: 'square',
  },
  {
    id: 'gal-singapore-3',
    src: '/images/travel/singapore-sentosa.webp',
    alt: 'Singapore harbourfront twilight panorama',
    title: 'Singapore Harbourfront',
    category: 'Singapore',
    aspect: 'square',
  },
  {
    id: 'gal-malaysia-1',
    src: '/images/travel/malaysia-skyline.webp',
    alt: 'Petronas Twin Towers illuminated in Kuala Lumpur, Malaysia',
    title: 'Petronas Twin Towers, Kuala Lumpur',
    category: 'Malaysia',
    aspect: 'wide',
  },
  {
    id: 'gal-malaysia-2',
    src: '/images/travel/malaysia-langkawi.webp',
    alt: 'Calm sunset beach lined with palms in Langkawi, Malaysia',
    title: 'Langkawi Island Sunset',
    category: 'Malaysia',
    aspect: 'square',
  },
  {
    id: 'gal-malaysia-3',
    src: '/images/travel/malaysia-coast.webp',
    alt: 'Elevated mountain skybridge over lush Malaysian rainforest',
    title: 'Malaysian Tropical Landscapes',
    category: 'Malaysia',
    aspect: 'square',
  },
  {
    id: 'gal-cruise-1',
    src: '/images/travel/cruise-ocean.webp',
    alt: 'Modern passenger cruise ship gliding across deep sapphire ocean waters at sunset',
    title: 'Ocean Cruise Voyages',
    category: 'Cruises',
    aspect: 'wide',
  },
  {
    id: 'gal-cruise-2',
    src: '/images/travel/cruise-deck.webp',
    alt: 'Cruise deck railing overlooking golden sunset horizon over the sea',
    title: 'Ocean Horizon at Sunset',
    category: 'Cruises',
    aspect: 'square',
  },
  {
    id: 'gal-cruise-3',
    src: '/images/travel/cruise-waterfront.webp',
    alt: 'Multi-deck ocean passenger cruise ship docked along coastal terminal',
    title: 'Cruise Harbour Departures',
    category: 'Cruises',
    aspect: 'square',
  },
];

export function getDestinationBySlug(slug: string): DestinationConfig | undefined {
  return HOLIDAY_DESTINATIONS.find((item) => item.slug === slug);
}
