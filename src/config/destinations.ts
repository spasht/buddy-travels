import type { DestinationConfig, GalleryImage } from '../types';

export const HOLIDAY_DESTINATIONS: DestinationConfig[] = [
  // ================= INTERNATIONAL =================
  {
    slug: 'dubai',
    name: 'Dubai',
    countryName: 'United Arab Emirates',
    region: 'International',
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
    region: 'International',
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
    region: 'International',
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
    region: 'International',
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
    region: 'International',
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
    slug: 'indonesia',
    name: 'Indonesia',
    countryName: 'Indonesia',
    region: 'International',
    flagCode: 'ID',
    routePath: '/holidays/indonesia',
    cardDescription:
      'Discover Bali’s serene water temples, emerald terraced hills, volcanic vistas and tropical island coasts.',
    heroSubtitle:
      'Explore Bali’s cultural heartlands, tranquil highland lakes, scenic coastal cliffs and relaxing island resorts.',
    heroImage: '/images/travel/indonesia.webp',
    heroAlt: 'Pura Ulun Danu Bratan water temple on Lake Beratan in Bali, Indonesia',
    cardImage: '/images/travel/indonesia.webp',
    cardAlt: 'Pura Ulun Danu Bratan temple on tranquil waters in Bali, Indonesia',
    overview: [
      'Spread across breathtaking volcanic islands, Indonesia—especially Bali, Ubud, Nusa Penida and its scenic coastal enclaves—combines lush rice terraces, tranquil lakeside temples, serene beaches and warm hospitality.',
      'Buddy Journey Travel helps travellers discuss customized Indonesia and Bali holiday enquiries covering flight routes, stay styles and applicable visa assistance.',
    ],
    popularAttractions: [
      {
        title: 'Bali Temples & Highland Lakes',
        description:
          'Visit iconic lakeside shrines like Ulun Danu Bratan surrounded by cool misty hills.',
      },
      {
        title: 'Ubud Terraces & Cultural Villages',
        description:
          'Explore lush green rice terraces, artisan markets and peaceful rainforest retreats.',
      },
      {
        title: 'Coastal Cliffs & Island Bays',
        description:
          'Enjoy scenic ocean lookouts, golden sunsets and tranquil beach escapes.',
      },
      {
        title: 'Tropical Resort & Villa Stays',
        description:
          'Choose from relaxed beachfront hotels or serene hillside hideaways.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/indonesia.webp',
        alt: 'Traditional tiered Balinese water temple reflecting on Lake Beratan',
        caption: 'Ulun Danu Bratan, Bali, Indonesia',
      },
    ],
    experienceCategories: [
      {
        title: 'Romantic Getaways',
        description:
          'Peaceful island villas, scenic sunset cliffs and serene hillside stays.',
      },
      {
        title: 'Beach Holidays',
        description:
          'Combine coastal relaxation with coastal island sightseeing.',
      },
      {
        title: 'Family Holidays',
        description:
          'Well-paced cultural landmarks, nature parks and beachfront leisure.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Tailor stays across Ubud, southern Bali coasts or island extensions.',
      },
    ],
    relatedVisaSlug: 'indonesia',
    faqs: [
      {
        question: 'Does Buddy Journey Travel assist with Indonesia and Bali visa guidance?',
        answer:
          'Yes. Connect with our visa desk or visit our Indonesia Visa Assistance page to check current electronic visa-on-arrival and arrival declaration steps for your passport.',
      },
    ],
    seo: {
      title: 'Indonesia & Bali Holiday Packages & Enquiries | Buddy Journey Travel',
      description:
        'Explore customized Indonesia and Bali holiday enquiries along with flight, stay and Indonesia visa assistance at Buddy Journey Travel.',
      keywords: [
        'Indonesia holiday packages',
        'Bali tour enquiry',
        'Indonesia visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/indonesia.webp',
    },
  },
  {
    slug: 'almaty-kazakhstan',
    name: 'Almaty, Kazakhstan',
    countryName: 'Kazakhstan',
    region: 'International',
    flagCode: 'KZ',
    routePath: '/holidays/almaty-kazakhstan',
    cardDescription:
      'Discover alpine lakes, snow-dusted Tian Shan mountain peaks and leafy cosmopolitan boulevards in Almaty.',
    heroSubtitle:
      'Explore Kazakhstan’s scenic mountain capital surrounded by turquoise alpine lakes, canyons and crisp highland air.',
    heroImage: '/images/travel/almaty-kazakhstan.webp',
    heroAlt: 'Turquoise Big Almaty Lake framed by snow-capped Tian Shan peaks in Kazakhstan',
    cardImage: '/images/travel/almaty-kazakhstan.webp',
    cardAlt: 'Big Almaty Lake and Tian Shan mountain range, Kazakhstan',
    overview: [
      'Framed by the dramatic Tian Shan mountains, Almaty offers a striking blend of tree-lined city boulevards, vibrant bazaars, alpine ridges and turquoise mountain lakes.',
      'Buddy Journey Travel helps travellers discuss customized Almaty and Kazakhstan holiday enquiries along with flights, accommodation options and Kazakhstan visa guidance.',
    ],
    popularAttractions: [
      {
        title: 'Big Almaty Lake & Tian Shan Peaks',
        description:
          'Take in glacial turquoise waters encircled by soaring snow-dusted alpine peaks.',
      },
      {
        title: 'Mountain Resorts & Cableways',
        description:
          'Enjoy panoramic mountain ridges, crisp highland scenery and year-round alpine viewpoints.',
      },
      {
        title: 'Almaty Parks & City Cafes',
        description:
          'Stroll through leafy avenues, historic cathedrals and lively cultural squares.',
      },
      {
        title: 'Scenic Canyons & Day Excursions',
        description:
          'Explore surrounding steppe valleys and dramatic natural rock formations.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/almaty-kazakhstan.webp',
        alt: 'Big Almaty Lake surrounded by snow-covered mountain ridges in Kazakhstan',
        caption: 'Big Almaty Lake & Tian Shan Range',
      },
    ],
    experienceCategories: [
      {
        title: 'Mountain & Scenic Tours',
        description:
          'Focus on alpine lake vistas, mountain viewpoints and outdoor photography stops.',
      },
      {
        title: 'Couple & Friends Getaways',
        description:
          'Enjoy cosmopolitan cafes balanced with easy day trips into the mountains.',
      },
      {
        title: 'Family Holidays',
        description:
          'Comfortable city stays paired with gentle scenic mountain excursions.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Combine Almaty with Central Asian or Caucasus routes tailored to your dates.',
      },
    ],
    relatedVisaSlug: 'kazakhstan',
    faqs: [
      {
        question: 'Can I enquire about both Almaty holiday planning and Kazakhstan visa rules?',
        answer:
          'Yes. Buddy Journey Travel assists with flight and stay enquiries for Almaty as well as Kazakhstan visa or entry-exemption checks based on your passport nationality.',
      },
    ],
    seo: {
      title: 'Almaty, Kazakhstan Holiday Packages & Enquiries | Buddy Journey Travel',
      description:
        'Plan Almaty and Kazakhstan holiday enquiries featuring Tian Shan mountain views, Big Almaty Lake and Kazakhstan visa guidance with Buddy Journey Travel.',
      keywords: [
        'Almaty Kazakhstan holiday',
        'Almaty tour enquiry',
        'Kazakhstan visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/almaty-kazakhstan.webp',
    },
  },
  {
    slug: 'baku-azerbaijan',
    name: 'Baku, Azerbaijan',
    countryName: 'Azerbaijan',
    region: 'International',
    flagCode: 'AZ',
    routePath: '/holidays/baku-azerbaijan',
    cardDescription:
      'Experience the architectural Flame Towers, walled Old City heritage and Caspian Sea promenade in Baku.',
    heroSubtitle:
      'Discover where ancient Silk Road stone alleys meet contemporary Caspian waterfront architecture.',
    heroImage: '/images/travel/baku-azerbaijan.webp',
    heroAlt: 'Modern Flame Towers rising above the skyline of Baku, Azerbaijan',
    cardImage: '/images/travel/baku-azerbaijan.webp',
    cardAlt: 'Flame Towers in Baku, Azerbaijan',
    overview: [
      'Positioned along the Caspian Sea, Baku seamlessly contrasts medieval walled quarters and Silk Road heritage with bold contemporary architecture such as the Flame Towers and seaside boulevards.',
      'Connect with Buddy Journey Travel to discuss customized Baku and Azerbaijan holiday plans, flight tickets, hotel stays and Azerbaijan visa assistance.',
    ],
    popularAttractions: [
      {
        title: 'Flame Towers & Baku Skyline',
        description:
          'Admire Azerbaijan’s signature modern skyline overlooking the Caspian waterfront.',
      },
      {
        title: 'Icherisheher (Old City)',
        description:
          'Wander cobblestone alleyways, historic stonework and artisan courtyard squares.',
      },
      {
        title: 'Caspian Boulevard Waterfront',
        description:
          'Relax along scenic seaside walkways, lively fountains and waterfront cultural hubs.',
      },
      {
        title: 'Highland & Cultural Day Trips',
        description:
          'Explore mountain villages and geological wonders beyond the capital.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/baku-azerbaijan.webp',
        alt: 'Flame Towers illuminated against clear blue sky in Baku',
        caption: 'Flame Towers, Baku Skyline',
      },
    ],
    experienceCategories: [
      {
        title: 'City Exploration',
        description:
          'Discover medieval Silk Road streets alongside modern waterfront architecture.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Evening boulevard promenades, panoramic hilltop city views and boutique stays.',
      },
      {
        title: 'Group Travel',
        description:
          'Well-paced cultural and scenic enquiries for friends and multi-family groups.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Pair Baku with Caucasus destinations like Georgia or Armenia.',
      },
    ],
    relatedVisaSlug: 'azerbaijan',
    faqs: [
      {
        question: 'Does Buddy Journey Travel assist with Azerbaijan visa enquiries?',
        answer:
          'Yes. We assist travellers in discussing Azerbaijan electronic visa or consular requirements applicable to their passport nationality.',
      },
    ],
    seo: {
      title: 'Baku, Azerbaijan Holiday Packages & Enquiries | Buddy Journey Travel',
      description:
        'Explore Baku and Azerbaijan holiday enquiries featuring the Flame Towers, Old City and Caspian waterfront plus visa assistance.',
      keywords: [
        'Baku Azerbaijan holiday',
        'Azerbaijan tour enquiry',
        'Azerbaijan visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/baku-azerbaijan.webp',
    },
  },
  {
    slug: 'uzbekistan',
    name: 'Uzbekistan',
    countryName: 'Uzbekistan',
    region: 'International',
    flagCode: 'UZ',
    routePath: '/holidays/uzbekistan',
    cardDescription:
      'Step into Silk Road history across Tashkent, Samarkand’s turquoise Registan and Bukhara.',
    heroSubtitle:
      'Explore luminous turquoise domes, ancient Silk Road plazas, bustling bazaars and rich Central Asian hospitality.',
    heroImage: '/images/travel/uzbekistan.webp',
    heroAlt: 'Registan Square historic turquoise madrasahs in Samarkand, Uzbekistan',
    cardImage: '/images/travel/uzbekistan.webp',
    cardAlt: 'Registan Square in Samarkand, Uzbekistan',
    overview: [
      'Uzbekistan is the cultural heart of the ancient Silk Road, celebrated for Samarkand’s monumental turquoise tilework, Tashkent’s leafy boulevards and Bukhara’s timeless architectural squares.',
      'Buddy Journey Travel helps you plan customized Uzbekistan travel enquiries covering flights, intercity travel coordination, stays and Uzbekistan visa guidance.',
    ],
    popularAttractions: [
      {
        title: 'Registan Square, Samarkand',
        description:
          'Stand amidst grand glazed-tile arches and historic Silk Road madrasahs.',
      },
      {
        title: 'Tashkent Capital City',
        description:
          'Experience wide avenues, ornate metro stations, traditional bazaars and modern plazas.',
      },
      {
        title: 'Bukhara Old Town',
        description:
          'Explore centuries-old trading domes, tranquil ponds and mud-brick courtyards.',
      },
      {
        title: 'Cultural Cuisine & Craft Bazaars',
        description:
          'Discover ceramic workshops, woven textiles and famed Central Asian hospitality.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/uzbekistan.webp',
        alt: 'Registan Square architectural ensemble in Samarkand under clear sky',
        caption: 'Registan Square, Samarkand',
      },
    ],
    experienceCategories: [
      {
        title: 'Cultural & Heritage Tours',
        description:
          'Immerse yourself in iconic Silk Road architecture across Tashkent and Samarkand.',
      },
      {
        title: 'Group Travel',
        description:
          'Ideal multi-city cultural discovery enquiries for families and travel clubs.',
      },
      {
        title: 'City Exploration',
        description:
          'Explore vibrant markets, historic squares and scenic urban parks.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Tailor city durations and rail or flight connections around your schedule.',
      },
    ],
    relatedVisaSlug: 'uzbekistan',
    faqs: [
      {
        question: 'Can I enquire about Uzbekistan visa requirements with Buddy Journey Travel?',
        answer:
          'Yes. Connect with our visa desk to check applicable Uzbekistan electronic visa or entry-exemption rules for your nationality.',
      },
    ],
    seo: {
      title: 'Uzbekistan Tour Packages & Silk Road Enquiries | Buddy Journey Travel',
      description:
        'Plan Uzbekistan holiday enquiries for Tashkent, Samarkand and Bukhara along with Uzbekistan visa assistance at Buddy Journey Travel.',
      keywords: [
        'Uzbekistan tour packages',
        'Samarkand Tashkent holiday',
        'Uzbekistan visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/uzbekistan.webp',
    },
  },
  {
    slug: 'georgia',
    name: 'Georgia',
    countryName: 'Georgia',
    region: 'International',
    flagCode: 'GE',
    routePath: '/holidays/georgia',
    cardDescription:
      'Discover dramatic Caucasus peaks, charming Tbilisi Old Town lanes and timeless mountain valleys.',
    heroSubtitle:
      'Experience soaring Caucasus mountain vistas, cobblestone Tbilisi balconies and centuries-old mountain hospitality.',
    heroImage: '/images/travel/georgia.webp',
    heroAlt: 'Gergeti Trinity Church beneath snow-capped Caucasus peaks in Georgia',
    cardImage: '/images/travel/georgia.webp',
    cardAlt: 'Gergeti Trinity Church in Kazbegi, Georgia',
    overview: [
      'Nestled between Europe and Asia in the Greater Caucasus mountains, Georgia captivates visitors with Tbilisi’s colourful timber-balconied lanes, alpine valleys like Kazbegi and vibrant culinary traditions.',
      'Buddy Journey Travel coordinates Georgia holiday enquiries alongside flights, accommodation suggestions and Georgia visa assistance.',
    ],
    popularAttractions: [
      {
        title: 'Kazbegi & Caucasus Mountains',
        description:
          'Take in sweeping alpine backdrops and iconic mountaintop stone architecture.',
      },
      {
        title: 'Tbilisi Old Town & Riverfront',
        description:
          'Wander winding cobblestone streets, sulfur bath quarters and panoramic hilltop fortresses.',
      },
      {
        title: 'Scenic Mountain Passes',
        description:
          'Drive past emerald valleys, crystal reservoirs and dramatic alpine ridges.',
      },
      {
        title: 'Cultural & Culinary Heritage',
        description:
          'Experience warm Georgian hospitality, artisan markets and regional cuisine.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/georgia.webp',
        alt: 'Gergeti Trinity Church perched high against misty Caucasus peaks in Georgia',
        caption: 'Kazbegi Caucasus Panorama',
      },
    ],
    experienceCategories: [
      {
        title: 'Mountain & Scenic Tours',
        description:
          'Pair vibrant city charm in Tbilisi with dramatic Caucasus mountain vistas.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Cosy boutique Old Town stays, scenic cable car views and mountain sunsets.',
      },
      {
        title: 'Family Holidays',
        description:
          'Enjoy flexible, unhurried scenic travel suited for all age groups.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Combine Georgia with Armenia or Baku for an unforgettable Caucasus journey.',
      },
    ],
    relatedVisaSlug: 'georgia',
    faqs: [
      {
        question: 'Do you assist with Georgia visa and entry enquiries?',
        answer:
          'Yes. Visit our Georgia Visa Assistance page or message our team with your passport nationality and residence details to verify applicable entry channels.',
      },
    ],
    seo: {
      title: 'Georgia Tour Packages & Travel Enquiries | Buddy Journey Travel',
      description:
        'Explore Georgia holiday enquiries featuring Tbilisi and the Caucasus mountains along with Georgia visa assistance at Buddy Journey Travel.',
      keywords: [
        'Georgia holiday packages',
        'Tbilisi Kazbegi trip',
        'Georgia visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/georgia.webp',
    },
  },
  {
    slug: 'armenia',
    name: 'Armenia',
    countryName: 'Armenia',
    region: 'International',
    flagCode: 'AM',
    routePath: '/holidays/armenia',
    cardDescription:
      'Explore Mount Ararat horizons, historic stone monasteries, Yerevan plazas and alpine lakes.',
    heroSubtitle:
      'Discover ancient highland heritage, rose-tuff architecture in Yerevan and sweeping views of snow-capped Mount Ararat.',
    heroImage: '/images/travel/armenia.webp',
    heroAlt: 'Historic Khor Virap monastery framed against snow-capped Mount Ararat in Armenia',
    cardImage: '/images/travel/armenia.webp',
    cardAlt: 'Khor Virap and Mount Ararat panorama in Armenia',
    overview: [
      'Steeped in millennia of highland history, Armenia pairs Yerevan’s welcoming limestone plazas and cafe culture with dramatic basalt gorges, Lake Sevan and panoramic views of Mount Ararat.',
      'Reach out to Buddy Journey Travel to discuss customized Armenia holiday enquiries, flight routes, stays and Armenia visa assistance.',
    ],
    popularAttractions: [
      {
        title: 'Mount Ararat Horizons & Khor Virap',
        description:
          'Behold monumental snow-capped peaks rising high above historic valley viewpoints.',
      },
      {
        title: 'Yerevan & The Cascade',
        description:
          'Enjoy open-air sculpture terraces, pink-tuff stone architecture and bustling evening squares.',
      },
      {
        title: 'Highland Lakes & Gorges',
        description:
          'Explore serene alpine lakes, cliffside vistas and historic stone carvings.',
      },
      {
        title: 'Artisan Markets & Local Culture',
        description:
          'Discover traditional crafts, open-air markets and welcoming Armenian hospitality.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/armenia.webp',
        alt: 'Monastery overlooking fertile plains with Mount Ararat in the distance',
        caption: 'Mount Ararat Horizon, Armenia',
      },
    ],
    experienceCategories: [
      {
        title: 'Cultural & Heritage Tours',
        description:
          'Discover ancient monuments, scenic mountain plateaus and historic valleys.',
      },
      {
        title: 'City Exploration',
        description:
          'Relax in Yerevan’s walkable squares, museums and vibrant street cafes.',
      },
      {
        title: 'Group Travel',
        description:
          'Seamless travel planning for friends, families and multi-country Caucasus groups.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Combine Armenia smoothly with neighbouring Georgia.',
      },
    ],
    relatedVisaSlug: 'armenia',
    faqs: [
      {
        question: 'Can I combine Armenia and Georgia in one travel enquiry?',
        answer:
          'Yes. Mention multi-country Caucasus preferences in the customized tour form so our team can assist with coordinated travel and visa enquiries.',
      },
    ],
    seo: {
      title: 'Armenia Holiday Packages & Travel Enquiries | Buddy Journey Travel',
      description:
        'Plan Armenia holiday enquiries featuring Yerevan and Mount Ararat vistas alongside Armenia visa assistance at Buddy Journey Travel.',
      keywords: [
        'Armenia holiday packages',
        'Yerevan Armenia trip',
        'Armenia visa assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/armenia.webp',
    },
  },
  {
    slug: 'maldives',
    name: 'Maldives',
    countryName: 'Maldives',
    region: 'International',
    flagCode: 'MV',
    routePath: '/holidays/maldives',
    cardDescription:
      'Escape to crystal-clear coral lagoons, white sandbanks and serene Indian Ocean island retreats.',
    heroSubtitle:
      'Unwind beside tranquil turquoise lagoons, vibrant marine reefs and secluded Indian Ocean horizons.',
    heroImage: '/images/travel/maldives.webp',
    heroAlt: 'Aerial view of turquoise lagoon and island villas in the Maldives',
    cardImage: '/images/travel/maldives.webp',
    cardAlt: 'Turquoise lagoon and island overwater villas in the Maldives',
    overview: [
      'Spread across sparkling coral atolls in the Indian Ocean, the Maldives is synonymous with serene lagoons, white-sand shorelines and tranquil island getaways for couples and families alike.',
      'Buddy Journey Travel helps you explore Maldives stay and flight enquiries tailored to your preferred travel dates, island style and budget, alongside Maldives pre-immigration assistance.',
    ],
    popularAttractions: [
      {
        title: 'Turquoise Atoll Lagoons',
        description:
          'Enjoy calm shallow reefs, sunlit sandbanks and breathtaking aerial ocean hues.',
      },
      {
        title: 'Island Resort & Lagoon Retreats',
        description:
          'Discuss island stay categories suited for romantic escapes or family vacations.',
      },
      {
        title: 'Coral Reefs & Ocean Horizons',
        description:
          'Experience peaceful marine environments, sunset piers and starry island evenings.',
      },
      {
        title: 'Seamless Island Transfers',
        description:
          'Coordinate flight arrivals with island stay timing upon enquiry.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/maldives.webp',
        alt: 'Overwater villas and winding wooden walkways above turquoise waters in the Maldives',
        caption: 'Maldives Atoll Lagoon',
      },
    ],
    experienceCategories: [
      {
        title: 'Romantic Getaways',
        description:
          'Tranquil island retreats crafted for honeymoons, anniversaries and quiet escapes.',
      },
      {
        title: 'Beach Holidays',
        description:
          'Pure oceanfront relaxation surrounded by clear coral waters.',
      },
      {
        title: 'Family Holidays',
        description:
          'Calm shallow lagoons and family-oriented island resort stays.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Tailor stay duration, flights and room preferences around your dates.',
      },
    ],
    relatedVisaSlug: 'maldives',
    faqs: [
      {
        question: 'Do you also assist with Maldives pre-arrival declaration steps?',
        answer:
          'Yes. Our Maldives Pre-Immigration Assistance page outlines how our team helps travellers understand applicable pre-arrival traveller declaration requirements.',
      },
    ],
    seo: {
      title: 'Maldives Holiday Packages & Island Enquiries | Buddy Journey Travel',
      description:
        'Explore Maldives beach and lagoon holiday enquiries alongside flight options and pre-immigration guidance at Buddy Journey Travel.',
      keywords: [
        'Maldives holiday packages',
        'Maldives honeymoon enquiry',
        'Maldives pre-immigration assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/maldives.webp',
    },
  },
  {
    slug: 'mauritius',
    name: 'Mauritius',
    countryName: 'Mauritius',
    region: 'International',
    flagCode: 'MU',
    routePath: '/holidays/mauritius',
    cardDescription:
      'Discover emerald volcanic peaks, coral-ringed bays and warm tropical island hospitality in Mauritius.',
    heroSubtitle:
      'Experience dramatic volcanic silhouettes like Le Morne, sunlit sandy shores and lush botanical highlands.',
    heroImage: '/images/travel/mauritius.webp',
    heroAlt: 'Le Morne Brabant peninsula surrounded by turquoise coral lagoons in Mauritius',
    cardImage: '/images/travel/mauritius.webp',
    cardAlt: 'Le Morne peninsula and turquoise sea in Mauritius',
    overview: [
      'Ringed by vibrant coral reefs and dramatic volcanic mountain backdrops, Mauritius combines relaxing coastal resorts with scenic inland waterfalls, botanical gardens and multicultural heritage.',
      'Connect with Buddy Journey Travel to discuss customized Mauritius holiday plans, flight routes, beachfront stay options and pre-arrival requirements.',
    ],
    popularAttractions: [
      {
        title: 'Le Morne Peninsula & Coral Lagoons',
        description:
          'Admire dramatic emerald coastal peaks framed by shallow turquoise lagoons.',
      },
      {
        title: 'Island Coastlines & Bays',
        description:
          'Enjoy calm sunlit beaches ideal for relaxing family holidays and couples.',
      },
      {
        title: 'Lush Highlands & Waterfalls',
        description:
          'Explore volcanic craters, colourful earth landscapes and scenic forest trails.',
      },
      {
        title: 'Vibrant Markets & Island Culture',
        description:
          'Experience warm Mauritian hospitality, harbourfront promenades and diverse cuisine.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/mauritius.webp',
        alt: 'Aerial view of Le Morne mountain peninsula and turquoise lagoon in Mauritius',
        caption: 'Le Morne Brabant Coastline, Mauritius',
      },
    ],
    experienceCategories: [
      {
        title: 'Romantic Getaways',
        description:
          'Sunset beaches and lush mountain-meets-sea scenery for memorable escapes.',
      },
      {
        title: 'Family Holidays',
        description:
          'Blend beachfront relaxation with gentle nature reserves and scenic day excursions.',
      },
      {
        title: 'Beach Holidays',
        description:
          'Explore Mauritius’s renowned northern, eastern and southwestern shorelines.',
      },
      {
        title: 'Customized International Tours',
        description:
          'Coordinate flights, hotel preferences and stay length with our travel desk.',
      },
    ],
    relatedVisaSlug: 'mauritius',
    faqs: [
      {
        question: 'Can Buddy Journey Travel assist with Mauritius flights, stays and entry steps?',
        answer:
          'Yes. Share your preferred dates and passport nationality so we can discuss flights, accommodation options and applicable entry or pre-arrival guidance.',
      },
    ],
    seo: {
      title: 'Mauritius Holiday Packages & Island Enquiries | Buddy Journey Travel',
      description:
        'Plan customized Mauritius holiday enquiries featuring coastal lagoons, Le Morne landscapes and flight/hotel support with Buddy Journey Travel.',
      keywords: [
        'Mauritius holiday packages',
        'Mauritius beach enquiry',
        'Mauritius travel assistance',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/mauritius.webp',
    },
  },
  {
    slug: 'genting-cruise-singapore',
    name: 'Genting Cruise Singapore',
    countryName: 'Singapore Waterfront',
    region: 'International',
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

  // ================= DOMESTIC (INDIA) =================
  {
    slug: 'gujarat',
    name: 'Gujarat',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/gujarat',
    cardDescription:
      'Explore the surreal White Rann of Kutch, heritage stepwells, coastal shrines and vibrant Gujarati culture.',
    heroSubtitle:
      'Discover endless salt-desert horizons, intricate architectural heritage, wildlife sanctuaries and warm hospitality across Gujarat.',
    heroImage: '/images/travel/india-gujarat.webp',
    heroAlt: 'Expansive White Rann of Kutch salt desert horizon in Gujarat, India',
    cardImage: '/images/travel/india-gujarat.webp',
    cardAlt: 'Rann of Kutch landscape in Gujarat, India',
    overview: [
      'Gujarat offers extraordinary geographic and cultural variety—from the shimmering salt flats of the Rann of Kutch and historic stepwells to serene coastal temples, wildlife reserves and bustling heritage cities.',
      'Buddy Journey Travel assists families, couples and groups with customized Gujarat holiday enquiries, rail/flight bookings and comfortable stay planning.',
    ],
    popularAttractions: [
      {
        title: 'White Rann of Kutch',
        description:
          'Witness vast moonlit salt desert horizons and colourful Kutchi handicrafts.',
      },
      {
        title: 'Heritage Architecture & Stepwells',
        description:
          'Explore ancient carved stonework, historic city quarters and monumental landmarks.',
      },
      {
        title: 'Coastal & Cultural Destinations',
        description:
          'Visit revered seaside towns, tranquil islands and vibrant culinary hubs.',
      },
      {
        title: 'Wildlife & Nature Reserves',
        description:
          'Discover renowned protected forests and scenic birdlife wetlands.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-gujarat.webp',
        alt: 'White salt desert plain stretching toward hills in Kutch, Gujarat',
        caption: 'Rann of Kutch Horizon, Gujarat',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Comfortable multi-city heritage, cultural and wildlife journeys across Gujarat.',
      },
      {
        title: 'Cultural & Heritage Tours',
        description:
          'Celebrate regional crafts, architecture, festivals and cuisine.',
      },
      {
        title: 'Group Travel',
        description:
          'Coordinated travel arrangements for extended families and community tours.',
      },
      {
        title: 'Customized Domestic Tours',
        description:
          'Tailor routes across Kutch, Saurashtra, Ahmedabad or Kevadia around your schedule.',
      },
    ],
    faqs: [
      {
        question: 'Can Buddy Journey Travel arrange both flights/trains and stays for Gujarat?',
        answer:
          'Yes. Share your preferred Gujarat destinations, travel dates and group size so our team can discuss flight, hotel and itinerary options.',
      },
    ],
    seo: {
      title: 'Gujarat Holiday Packages & Domestic Travel Enquiries | Buddy Journey Travel',
      description:
        'Plan customized Gujarat holiday enquiries including the Rann of Kutch, heritage cities and coastal destinations with Buddy Journey Travel.',
      keywords: [
        'Gujarat holiday packages',
        'Rann of Kutch tour enquiry',
        'Domestic India tours',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-gujarat.webp',
    },
  },
  {
    slug: 'rajasthan',
    name: 'Rajasthan',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/rajasthan',
    cardDescription:
      'Discover majestic forts, rose-hued palaces, serene Udaipur lakes and golden Thar desert dunes.',
    heroSubtitle:
      'Step into India’s royal heritage across Jaipur, Udaipur, Jodhpur and Jaisalmer with thoughtfully planned stays.',
    heroImage: '/images/travel/india-rajasthan.webp',
    heroAlt: 'Intricate pink sandstone facade of Hawa Mahal in Jaipur, Rajasthan',
    cardImage: '/images/travel/india-rajasthan.webp',
    cardAlt: 'Hawa Mahal palace facade in Jaipur, Rajasthan',
    overview: [
      'Rajasthan enchants travellers with its hilltop fortresses, ornate palace facades in Jaipur, lakeside serenity in Udaipur, indigo alleys in Jodhpur and desert horizons in Jaisalmer.',
      'Buddy Journey Travel prepares tailored Rajasthan travel enquiries covering flights, heritage-style accommodation options and seamless multi-city pacing.',
    ],
    popularAttractions: [
      {
        title: 'Jaipur Pink City Landmarks',
        description:
          'Admire Hawa Mahal, hilltop fortresses, astronomical observatories and vibrant bazaars.',
      },
      {
        title: 'Udaipur Lakes & Palaces',
        description:
          'Experience tranquil lakeside views, marble courtyards and sunset hilltop vistas.',
      },
      {
        title: 'Jodhpur & Jaisalmer Desert Heritage',
        description:
          'Explore soaring desert ramparts, carved havelis and golden sand dunes.',
      },
      {
        title: 'Folk Music, Crafts & Cuisine',
        description:
          'Savour timeless royal hospitality, textiles and traditional Rajasthani evenings.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-rajasthan.webp',
        alt: 'Hawa Mahal honeycombed pink sandstone exterior in Jaipur, Rajasthan',
        caption: 'Hawa Mahal, Jaipur',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Rich storytelling, grand forts and welcoming hospitality suited for all generations.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Lakeside views in Udaipur and atmospheric heritage-inspired stays.',
      },
      {
        title: 'Cultural & Heritage Tours',
        description:
          'Discover multi-city royal circuits crafted around your preferred trip length.',
      },
      {
        title: 'Group Travel',
        description:
          'Coordinated travel options for family celebrations and milestone trips.',
      },
    ],
    faqs: [
      {
        question: 'Can I customize which Rajasthan cities are included in my enquiry?',
        answer:
          'Yes. Tell us which cities interest you—such as Jaipur, Udaipur, Jodhpur or Jaisalmer—and your preferred trip duration.',
      },
    ],
    seo: {
      title: 'Rajasthan Tour Packages & Heritage Enquiries | Buddy Journey Travel',
      description:
        'Explore customized Rajasthan holiday enquiries for Jaipur, Udaipur, Jodhpur and Jaisalmer with Buddy Journey Travel.',
      keywords: [
        'Rajasthan tour packages',
        'Jaipur Udaipur holiday enquiry',
        'Rajasthan family travel',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-rajasthan.webp',
    },
  },
  {
    slug: 'andaman-nicobar',
    name: 'Andaman & Nicobar',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/andaman-nicobar',
    cardDescription:
      'Unwind on powdery white beaches, vibrant coral reefs and tranquil turquoise island bays.',
    heroSubtitle:
      'Experience emerald Bay of Bengal waters, coastal rock arches and laid-back tropical island serenity.',
    heroImage: '/images/travel/india-andaman.webp',
    heroAlt: 'Natural coastal rock bridge and lush emerald beach in Andaman Islands, India',
    cardImage: '/images/travel/india-andaman.webp',
    cardAlt: 'Turquoise shoreline and coastal arch in Andaman and Nicobar Islands',
    overview: [
      'The Andaman & Nicobar Islands offer crystal-clear coral waters, palm-lined white beaches across Havelock (Swaraj Dweep) and Neil Island (Shaheed Dweep), and historic coastal heritage around Port Blair.',
      'Buddy Journey Travel helps you plan Andaman holiday enquiries with coordinated flight options, island stay suggestions and relaxed scheduling.',
    ],
    popularAttractions: [
      {
        title: 'Swaraj Dweep (Havelock) & Beaches',
        description:
          'Relax along wide white-sand bays framed by lush tropical rainforest.',
      },
      {
        title: 'Shaheed Dweep (Neil Island) Coastline',
        description:
          'Explore natural coral formations, calm shallow bays and serene sunset points.',
      },
      {
        title: 'Port Blair Heritage & Harbour',
        description:
          'Discover maritime museums, historic coastal landmarks and island viewpoints.',
      },
      {
        title: 'Marine Life & Reef Views',
        description:
          'Enjoy crystal-clear shallow reefs and peaceful tropical ocean scenery.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-andaman.webp',
        alt: 'Coastal stone arch beside emerald turquoise water in the Andaman Islands',
        caption: 'Andaman Island Coastline',
      },
    ],
    experienceCategories: [
      {
        title: 'Beach Holidays',
        description:
          'Unwind along some of India’s cleanest tropical beaches and turquoise bays.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Serene island mornings, sunset beaches and peaceful beachfront stays.',
      },
      {
        title: 'Family Holidays',
        description:
          'Easy-paced island transfers combined with heritage and coastal exploration.',
      },
      {
        title: 'Customized Domestic Tours',
        description:
          'Coordinate flights to Port Blair and island stay preferences together.',
      },
    ],
    faqs: [
      {
        question: 'Can Buddy Journey Travel help coordinate flights and island stays for Andaman?',
        answer:
          'Yes. Submit your departure city and travel dates to discuss coordinated air tickets and island accommodation options.',
      },
    ],
    seo: {
      title: 'Andaman & Nicobar Holiday Packages & Enquiries | Buddy Journey Travel',
      description:
        'Plan Andaman and Nicobar Islands holiday enquiries featuring Havelock, Neil Island and Port Blair with Buddy Journey Travel.',
      keywords: [
        'Andaman Nicobar holiday packages',
        'Andaman island trip enquiry',
        'Havelock Neil Island travel',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-andaman.webp',
    },
  },
  {
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/himachal-pradesh',
    cardDescription:
      'Breathe crisp cedar mountain air across Shimla, Manali, Dharamshala and dramatic Himalayan valleys.',
    heroSubtitle:
      'Discover pine-clad Himalayan ridges, colonial hillside towns, winding river valleys and alpine passes.',
    heroImage: '/images/travel/india-himachal.webp',
    heroAlt: 'Mountain ridges and hillside townscape of Shimla in Himachal Pradesh, India',
    cardImage: '/images/travel/india-himachal.webp',
    cardAlt: 'Himalayan hillside scenery in Shimla, Himachal Pradesh',
    overview: [
      'From the heritage hillside avenues of Shimla and lush cedar slopes of Manali to the peaceful monasteries of Dharamshala and dramatic high-altitude terrain of Spiti, Himachal Pradesh welcomes travellers year-round.',
      'Buddy Journey Travel helps families, couples and friends discuss Himachal travel enquiries tailored to season, comfort and pace.',
    ],
    popularAttractions: [
      {
        title: 'Shimla & Pine Ridge Trails',
        description:
          'Stroll scenic ridge walkways surrounded by cool deodar forests and mountain panoramas.',
      },
      {
        title: 'Kullu-Manali Valley Views',
        description:
          'Admire glacial river valleys, apple orchards and snow-dusted Himalayan peaks.',
      },
      {
        title: 'Dharamshala & McLeod Ganj',
        description:
          'Experience tranquil hillside monasteries, tea slopes and Dhauladhar mountain backdrops.',
      },
      {
        title: 'Highland Passes & Scenic Drives',
        description:
          'Explore memorable mountain lookouts and picturesque valley roads.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-himachal.webp',
        alt: 'Panoramic view across hillside rooftops and misty Himalayan ridges in Shimla',
        caption: 'Shimla Himalayan Ridges',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Comfortable mountain stays and relaxed hillside sightseeing for all ages.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Misty pine viewpoints, cosy valley retreats and crisp mountain evenings.',
      },
      {
        title: 'Group Travel',
        description:
          'Memorable Himalayan road journeys for friends and college or family groups.',
      },
      {
        title: 'Customized Domestic Tours',
        description:
          'Choose your preferred Himachal valleys and travel pace directly with our team.',
      },
    ],
    faqs: [
      {
        question: 'Can I enquire about seasonal travel options across Himachal Pradesh?',
        answer:
          'Yes. Share your intended travel month and preferred valleys so our team can discuss suitable route and stay options.',
      },
    ],
    seo: {
      title: 'Himachal Pradesh Tour Packages & Enquiries | Buddy Journey Travel',
      description:
        'Plan Himachal Pradesh holiday enquiries for Shimla, Manali, Dharamshala and Himalayan valleys with Buddy Journey Travel.',
      keywords: [
        'Himachal Pradesh tour packages',
        'Shimla Manali holiday enquiry',
        'Dharamshala trip',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-himachal.webp',
    },
  },
  {
    slug: 'lakshadweep',
    name: 'Lakshadweep',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/lakshadweep',
    cardDescription:
      'Discover unspoiled coral atolls, dazzling turquoise lagoons and tranquil palms in the Arabian Sea.',
    heroSubtitle:
      'Unwind beside crystal-clear Indian coral reefs, powdery white shores and serene lagoon waters.',
    heroImage: '/images/travel/india-lakshadweep.webp',
    heroAlt: 'White sandy shore, swaying palms and turquoise coral lagoon in Lakshadweep, India',
    cardImage: '/images/travel/india-lakshadweep.webp',
    cardAlt: 'Kadmat Island lagoon and palm-lined beach in Lakshadweep',
    overview: [
      'A pristine archipelago of coral islands in the Arabian Sea, Lakshadweep captivates travellers seeking quiet turquoise lagoons, untouched beaches and clear marine vistas across islands like Agatti, Bangaram and Kadmat.',
      'Buddy Journey Travel supports Lakshadweep holiday enquiries by discussing travel planning steps, permit considerations, flight connections and accommodation options.',
    ],
    popularAttractions: [
      {
        title: 'Agatti & Bangaram Turquoise Lagoons',
        description:
          'Relax beside calm reef-sheltered waters glowing in brilliant shades of aqua and sapphire.',
      },
      {
        title: 'Kadmat Island Shorelines',
        description:
          'Enjoy quiet palm-fringed white sand beaches far from urban crowds.',
      },
      {
        title: 'Coral Reef & Lagoon Horizons',
        description:
          'Admire vibrant shallow marine ecosystems and tranquil ocean sunsets.',
      },
      {
        title: 'Entry Permit & Island Planning Support',
        description:
          'Get clarity on standard island travel planning steps when making your enquiry.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-lakshadweep.webp',
        alt: 'Palm-fringed beachfront along turquoise coral waters in Lakshadweep',
        caption: 'Lakshadweep Coral Lagoon',
      },
    ],
    experienceCategories: [
      {
        title: 'Beach Holidays',
        description:
          'Serene coastal horizons ideal for travellers seeking peaceful island waters.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Quiet tropical island shores away from crowded tourist circuits.',
      },
      {
        title: 'Family Holidays',
        description:
          'Gentle lagoon beaches and coordinated travel planning.',
      },
      {
        title: 'Customized Domestic Tours',
        description:
          'Discuss flights, stay availability and required island permit steps on enquiry.',
      },
    ],
    faqs: [
      {
        question: 'Are entry permits or special arrangements required for visiting Lakshadweep?',
        answer:
          'Visitors to Lakshadweep require applicable entry permits and confirmed travel arrangements under local guidelines. Contact our team to discuss current steps and lead times.',
      },
    ],
    seo: {
      title: 'Lakshadweep Holiday Packages & Island Enquiries | Buddy Journey Travel',
      description:
        'Explore Lakshadweep island holiday enquiries featuring turquoise coral lagoons, flight options and travel guidance with Buddy Journey Travel.',
      keywords: [
        'Lakshadweep holiday packages',
        'Lakshadweep tour enquiry',
        'Agatti Kadmat island trip',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-lakshadweep.webp',
    },
  },
  {
    slug: 'goa',
    name: 'Goa',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/goa',
    cardDescription:
      'Experience golden Arabian Sea sunsets, palm-lined beaches, heritage quarters and coastal charm.',
    heroSubtitle:
      'Relax along lively northern shores or tranquil southern coves with colourful heritage architecture and ocean sunsets.',
    heroImage: '/images/travel/india-goa.webp',
    heroAlt: 'Golden sunset over ocean waves along a Goa beach, India',
    cardImage: '/images/travel/india-goa.webp',
    cardAlt: 'Sunset waves along the Goa coastline in India',
    overview: [
      'Goa blends sun-drenched Arabian Sea beaches, centuries-old Portuguese-influenced quarters in Fontainhas, vibrant coastal markets and serene southern beach retreats into India’s favourite coastal escape.',
      'Whether planning a laid-back family stay in South Goa or an energetic trip with friends in North Goa, Buddy Journey Travel handles flight, resort and customized holiday enquiries.',
    ],
    popularAttractions: [
      {
        title: 'North & South Goa Beaches',
        description:
          'Choose between vibrant sunset beaches or peaceful palm-shaded coastal stretches.',
      },
      {
        title: 'Latin Quarter & Heritage Forts',
        description:
          'Explore colourful heritage lanes, coastal hilltop forts and historic churches.',
      },
      {
        title: 'Coastal Waterfront & Dining',
        description:
          'Enjoy sunset ocean breezes, river cruises and warm coastal hospitality.',
      },
      {
        title: 'Lush Spice Plantations & Hinterland',
        description:
          'Discover verdant inland hills, rivers and seasonal waterfall excursions.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-goa.webp',
        alt: 'Golden sun dipping over rolling ocean waves on the Goa coast',
        caption: 'Arabian Sea Sunset, Goa',
      },
    ],
    experienceCategories: [
      {
        title: 'Beach Holidays',
        description:
          'Tailor your stay between serene South Goa resorts and lively North Goa shores.',
      },
      {
        title: 'Group Travel',
        description:
          'Popular coastal getaway enquiries for friends, reunions and celebrations.',
      },
      {
        title: 'Family Holidays',
        description:
          'Relaxed beachfront stays, heritage sightseeing and gentle coastal leisure.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Golden ocean sunsets and serene coastal boutique retreats.',
      },
    ],
    faqs: [
      {
        question: 'Can you help choose between North Goa and South Goa stays?',
        answer:
          'Yes. Share whether you prefer lively beach hubs or quiet beachfront resorts, and our team will discuss suitable options for your dates.',
      },
    ],
    seo: {
      title: 'Goa Holiday Packages & Beach Stay Enquiries | Buddy Journey Travel',
      description:
        'Enquire for Goa flights, beachfront hotels and customized Goa holiday plans with Buddy Journey Travel.',
      keywords: [
        'Goa holiday packages',
        'Goa hotel booking enquiry',
        'North South Goa trip',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-goa.webp',
    },
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/kerala',
    cardDescription:
      'Glide across emerald Alleppey backwaters, misty Munnar tea gardens and tranquil coastal shores.',
    heroSubtitle:
      'Journey through palm-fringed lagoons, cool Western Ghats tea estates, wildlife sanctuaries and seaside heritage.',
    heroImage: '/images/travel/india-kerala.webp',
    heroAlt: 'Traditional wooden houseboat and canoe gliding through palm-lined Kerala backwaters',
    cardImage: '/images/travel/india-kerala.webp',
    cardAlt: 'Kerala backwaters houseboat surrounded by lush coconut palms',
    overview: [
      'Known as God’s Own Country, Kerala pairs tranquil palm-lined backwaters in Alleppey and Kumarakom with rolling emerald tea hills in Munnar, wildlife reserves in Thekkady and historic Fort Kochi.',
      'Buddy Journey Travel helps travellers discuss customized Kerala holiday enquiries, air tickets, houseboat or resort stays and family travel itineraries.',
    ],
    popularAttractions: [
      {
        title: 'Alleppey & Kumarakom Backwaters',
        description:
          'Drift calmly along mirror-like canals bordered by swaying coconut groves.',
      },
      {
        title: 'Munnar Tea Estates & Misty Hills',
        description:
          'Enjoy cool mountain air amidst undulating emerald tea plantations and valleys.',
      },
      {
        title: 'Fort Kochi & Coastal Heritage',
        description:
          'Walk beside Chinese fishing nets, colonial harbour lanes and vibrant art cafes.',
      },
      {
        title: 'Thekkady & Coastal Beaches',
        description:
          'Combine lush forest reserves with tranquil cliffs and sandy shores like Kovalam or Varkala.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-kerala.webp',
        alt: 'Traditional Kerala backwaters houseboat amidst green coconut palms',
        caption: 'Alleppey Backwaters, Kerala',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Balanced hills, backwaters and beachfront pacing loved by every generation.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Misty tea-estate retreats and serene backwater evenings.',
      },
      {
        title: 'Nature & Scenic Tours',
        description:
          'Experience lush Western Ghats valleys, lagoons and coastal coastlines.',
      },
      {
        title: 'Customized Domestic Tours',
        description:
          'Tailor city stops, resort categories and flight schedules around your dates.',
      },
    ],
    faqs: [
      {
        question: 'Can I combine Munnar, Thekkady and Alleppey in one Kerala enquiry?',
        answer:
          'Yes. Share your preferred duration, departure city and stay preferences so our team can discuss a tailored Kerala travel plan.',
      },
    ],
    seo: {
      title: 'Kerala Holiday Packages & Backwater Enquiries | Buddy Journey Travel',
      description:
        'Plan customized Kerala holiday enquiries across Munnar, Alleppey backwaters, Thekkady and Kochi with Buddy Journey Travel.',
      keywords: [
        'Kerala holiday packages',
        'Kerala backwaters tour',
        'Munnar Alleppey trip enquiry',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-kerala.webp',
    },
  },
  {
    slug: 'ooty',
    name: 'Ooty',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/ooty',
    cardDescription:
      'Unwind amidst Nilgiri misty tea estates, serene lakes, eucalyptus hills and botanical gardens in Ooty.',
    heroSubtitle:
      'Discover the Queen of Hill Stations across cool Nilgiri mountain valleys, historic viewpoints and tranquil lakes.',
    heroImage: '/images/travel/india-ooty.webp',
    heroAlt: 'Tranquil boating waters and eucalyptus-clad Nilgiri slopes at Ooty Lake, India',
    cardImage: '/images/travel/india-ooty.webp',
    cardAlt: 'Ooty Lake and lush Nilgiri forest slopes in Tamil Nadu, India',
    overview: [
      'Nestled high in Tamil Nadu’s Nilgiri Hills, Ooty welcomes travellers with rolling emerald tea gardens, cool pine and eucalyptus slopes, calm boating lakes and lush botanical parks.',
      'Buddy Journey Travel assists families, couples and groups with customized Ooty holiday enquiries—including nearby Coonoor stays, flights or rail connections and comfortable transfers.',
    ],
    popularAttractions: [
      {
        title: 'Ooty Lake & Boating Promenade',
        description:
          'Relax beside calm mountain-ringed waters framed by tall eucalyptus groves.',
      },
      {
        title: 'Nilgiri Tea Estates & Lookouts',
        description:
          'Stroll through mist-draped tea slopes and panoramic hill viewpoints like Doddabetta.',
      },
      {
        title: 'Botanical & Rose Gardens',
        description:
          'Explore colourful terraced flower gardens and heritage woodland walks.',
      },
      {
        title: 'Coonoor Scenic Valley Drives',
        description:
          'Combine Ooty with neighbouring peaceful Nilgiri viewpoints and hill stays.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-ooty.webp',
        alt: 'Boats gliding across Ooty Lake beneath tall green Nilgiri hills',
        caption: 'Ooty Lake & Nilgiri Hills, Tamil Nadu',
      },
    ],
    experienceCategories: [
      {
        title: 'Family Holidays',
        description:
          'Gentle hill-station sightseeing, boating and pleasant year-round weather.',
      },
      {
        title: 'Romantic Getaways',
        description:
          'Misty tea-garden mornings and serene hillside cottage or resort stays.',
      },
      {
        title: 'Nature & Scenic Tours',
        description:
          'Explore Nilgiri forests, waterfalls and lush valley lookouts.',
      },
      {
        title: 'Customized Domestic Tours',
        description:
          'Pair Ooty easily with Coimbatore, Mysuru or Bengaluru travel routes.',
      },
    ],
    faqs: [
      {
        question: 'Can Ooty be combined with Coonoor or Mysuru in one enquiry?',
        answer:
          'Yes. Mention your preferred circuit, departure city and trip duration in the customized tour form so our team can assist accordingly.',
      },
    ],
    seo: {
      title: 'Ooty Holiday Packages & Nilgiri Travel Enquiries | Buddy Journey Travel',
      description:
        'Explore Ooty holiday enquiries featuring Ooty Lake, Nilgiri tea gardens and Coonoor with Buddy Journey Travel.',
      keywords: [
        'Ooty holiday packages',
        'Ooty tour enquiry',
        'Nilgiri hills family trip',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-ooty.webp',
    },
  },
  {
    slug: 'kedarkantha',
    name: 'Kedarkantha',
    countryName: 'India • Domestic',
    region: 'Domestic',
    flagCode: 'IN',
    routePath: '/holidays/kedarkantha',
    cardDescription:
      'Experience snow-blanketed Himalayan pine trails, alpine clearings and panoramic Uttarakhand mountain views.',
    heroSubtitle:
      'Journey to one of Uttarakhand’s beloved Himalayan mountain destinations above Sankri and the Garhwal valleys.',
    heroImage: '/images/travel/india-kedarkantha.webp',
    heroAlt: 'Snow-capped Kedarkantha Peak rising above Himalayan pine and rhododendron forests in Uttarakhand',
    cardImage: '/images/travel/india-kedarkantha.webp',
    cardAlt: 'Kedarkantha snow peak and alpine forest in Uttarakhand, India',
    overview: [
      'Set in Uttarakhand’s Govind Wildlife Sanctuary region above Sankri village, Kedarkantha is renowned for crisp alpine air, dense cedar and oak forests, clear winter snowfields and sweeping 360-degree Himalayan ridge views.',
      'Connect with Buddy Journey Travel to discuss customized Kedarkantha and Uttarakhand travel enquiries, base-route transport, Dehradun travel connections and group trip planning.',
    ],
    popularAttractions: [
      {
        title: 'Kedarkantha Summit Ridge Horizon',
        description:
          'Admire dramatic snow-covered Garhwal Himalayan peaks stretching across the horizon.',
      },
      {
        title: 'Sankri Mountain Village & Valley',
        description:
          'Experience tranquil Garhwali timber architecture and serene pine-clad river valleys.',
      },
      {
        title: 'Juda Ka Talab & Pine Clearings',
        description:
          'Take in scenic forest clearings nestled beneath soaring deodar and oak canopies.',
      },
      {
        title: 'Dehradun & Rishikesh Gateway Connections',
        description:
          'Coordinate travel arrivals, stays and mountain transfers seamlessly on enquiry.',
      },
    ],
    galleryImages: [
      {
        src: '/images/travel/india-kedarkantha.webp',
        alt: 'Snow-topped Kedarkantha Peak towering over alpine trees in Uttarakhand',
        caption: 'Kedarkantha Peak, Uttarakhand',
      },
    ],
    experienceCategories: [
      {
        title: 'Mountain & Scenic Tours',
        description:
          'Explore crisp Himalayan pine forests, snow views and mountain valley vistas.',
      },
      {
        title: 'Group Travel',
        description:
          'Ideal Himalayan group travel enquiries for friends and mountain enthusiasts.',
      },
      {
        title: 'Seasonal Winter & Spring Escapes',
        description:
          'Discuss seasonal weather windows and travel preparation directly with our team.',
      },
      {
        title: 'Customized Domestic Tours',
        description:
          'Combine Uttarakhand valley travel with flights or rail arrivals to Dehradun.',
      },
    ],
    faqs: [
      {
        question: 'Can Buddy Journey Travel coordinate flights, stays and Dehradun–Sankri transfers?',
        answer:
          'Yes. Share your preferred dates, group size and travel experience level so our team can discuss suitable Kedarkantha travel arrangements.',
      },
    ],
    seo: {
      title: 'Kedarkantha Travel Enquiries & Uttarakhand Mountain Trips | Buddy Journey Travel',
      description:
        'Plan Kedarkantha and Uttarakhand mountain travel enquiries with flight, stay and transfer support from Buddy Journey Travel.',
      keywords: [
        'Kedarkantha trip enquiry',
        'Kedarkantha Uttarakhand travel',
        'Himalayan winter holiday',
        'Buddy Journey Travel',
      ],
      ogImage: '/images/travel/india-kedarkantha.webp',
    },
  },
];

export const INTERNATIONAL_DESTINATIONS = HOLIDAY_DESTINATIONS.filter(
  (d) => d.region === 'International'
);

export const DOMESTIC_DESTINATIONS = HOLIDAY_DESTINATIONS.filter(
  (d) => d.region === 'Domestic'
);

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
    id: 'gal-cis-1',
    src: '/images/travel/almaty-kazakhstan.webp',
    alt: 'Turquoise Big Almaty Lake surrounded by snowy mountains in Kazakhstan',
    title: 'Almaty, Kazakhstan',
    category: 'CIS & Caucasus',
    aspect: 'wide',
  },
  {
    id: 'gal-cis-2',
    src: '/images/travel/baku-azerbaijan.webp',
    alt: 'Flame Towers skyline in Baku, Azerbaijan',
    title: 'Baku, Azerbaijan',
    category: 'CIS & Caucasus',
    aspect: 'square',
  },
  {
    id: 'gal-cis-3',
    src: '/images/travel/uzbekistan.webp',
    alt: 'Registan Square turquoise madrasahs in Samarkand, Uzbekistan',
    title: 'Samarkand, Uzbekistan',
    category: 'CIS & Caucasus',
    aspect: 'square',
  },
  {
    id: 'gal-cis-4',
    src: '/images/travel/georgia.webp',
    alt: 'Gergeti Trinity Church in the Caucasus mountains of Georgia',
    title: 'Kazbegi, Georgia',
    category: 'CIS & Caucasus',
    aspect: 'square',
  },
  {
    id: 'gal-cis-5',
    src: '/images/travel/armenia.webp',
    alt: 'Khor Virap monastery and snow-capped Mount Ararat in Armenia',
    title: 'Mount Ararat Horizon, Armenia',
    category: 'CIS & Caucasus',
    aspect: 'square',
  },
  {
    id: 'gal-island-1',
    src: '/images/travel/maldives.webp',
    alt: 'Overwater villas over turquoise waters in the Maldives',
    title: 'Maldives Atoll Lagoons',
    category: 'Islands',
    aspect: 'wide',
  },
  {
    id: 'gal-island-2',
    src: '/images/travel/mauritius.webp',
    alt: 'Le Morne Brabant mountain peninsula and turquoise sea in Mauritius',
    title: 'Le Morne Coastline, Mauritius',
    category: 'Islands',
    aspect: 'square',
  },
  {
    id: 'gal-island-3',
    src: '/images/travel/indonesia.webp',
    alt: 'Pura Ulun Danu Bratan water temple on Lake Beratan in Bali, Indonesia',
    title: 'Bali Water Temple, Indonesia',
    category: 'Islands',
    aspect: 'square',
  },
  {
    id: 'gal-dom-1',
    src: '/images/travel/india-rajasthan.webp',
    alt: 'Hawa Mahal palace facade in Jaipur, Rajasthan',
    title: 'Jaipur, Rajasthan',
    category: 'India Domestic',
    aspect: 'wide',
  },
  {
    id: 'gal-dom-2',
    src: '/images/travel/india-kerala.webp',
    alt: 'Wooden houseboat gliding through Kerala backwaters',
    title: 'Kerala Backwaters',
    category: 'India Domestic',
    aspect: 'square',
  },
  {
    id: 'gal-dom-3',
    src: '/images/travel/india-andaman.webp',
    alt: 'Turquoise shore and natural rock arch in Andaman Islands',
    title: 'Andaman & Nicobar Islands',
    category: 'India Domestic',
    aspect: 'square',
  },
  {
    id: 'gal-dom-4',
    src: '/images/travel/india-himachal.webp',
    alt: 'Himalayan hillside ridges in Shimla, Himachal Pradesh',
    title: 'Himachal Pradesh',
    category: 'India Domestic',
    aspect: 'square',
  },
  {
    id: 'gal-dom-5',
    src: '/images/travel/india-lakshadweep.webp',
    alt: 'White-sand Lakshadweep beach bordered by turquoise coral reef lagoon',
    title: 'Lakshadweep Lagoon',
    category: 'India Domestic',
    aspect: 'square',
  },
  {
    id: 'gal-dom-6',
    src: '/images/travel/india-goa.webp',
    alt: 'Golden ocean sunset along Goa beach',
    title: 'Goa Coastline',
    category: 'India Domestic',
    aspect: 'square',
  },
  {
    id: 'gal-dom-7',
    src: '/images/travel/india-gujarat.webp',
    alt: 'Expansive White Rann of Kutch in Gujarat',
    title: 'Rann of Kutch, Gujarat',
    category: 'India Domestic',
    aspect: 'square',
  },
  {
    id: 'gal-dom-8',
    src: '/images/travel/india-ooty.webp',
    alt: 'Boating across calm Ooty Lake surrounded by green Nilgiri hills',
    title: 'Ooty Lake, Tamil Nadu',
    category: 'India Domestic',
    aspect: 'square',
  },
  {
    id: 'gal-dom-9',
    src: '/images/travel/india-kedarkantha.webp',
    alt: 'Snow-capped Kedarkantha Peak rising above Himalayan trees in Uttarakhand',
    title: 'Kedarkantha Peak, Uttarakhand',
    category: 'India Domestic',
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
