import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Compass,
  Stamp,
  ArrowRight,
  AlertCircle,
  Expand,
  Anchor,
} from 'lucide-react';
import type { DestinationConfig, GalleryImage } from '../../types';
import { HOLIDAY_DESTINATIONS } from '../../config/destinations';
import { getVisaServiceBySlug } from '../../config/visaServices';
import { buildWhatsAppUrl, formatDestinationWhatsAppMessage } from '../../utils/whatsapp';
import { SEO } from '../common/SEO';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { CountryFlag } from '../common/CountryFlag';
import { ScrollReveal } from '../common/ScrollReveal';
import { TravelDisclaimer } from '../common/TravelDisclaimer';
import { FAQSection } from '../sections/FAQSection';
import { ImageLightbox } from '../sections/ImageLightbox';
import { DestinationCard } from './DestinationCard';
import { CruiseEnquiryForm } from '../forms/CruiseEnquiryForm';
import { CustomizedTourForm } from '../forms/CustomizedTourForm';

interface DestinationPageTemplateProps {
  destination: DestinationConfig;
}

export const DestinationPageTemplate: React.FC<DestinationPageTemplateProps> = ({
  destination,
}) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const whatsappUrl = buildWhatsAppUrl(
    formatDestinationWhatsAppMessage(destination.name)
  );
  const relatedVisa = destination.relatedVisaSlug
    ? getVisaServiceBySlug(destination.relatedVisaSlug)
    : undefined;
  const relatedDestinations = [
    ...HOLIDAY_DESTINATIONS.filter(
      (d) => d.slug !== destination.slug && d.region === destination.region
    ),
    ...HOLIDAY_DESTINATIONS.filter(
      (d) => d.slug !== destination.slug && d.region !== destination.region
    ),
  ].slice(0, 3);

  const galleryModalItems: GalleryImage[] = destination.galleryImages.map((img, i) => ({
    id: `${destination.slug}-gal-${i}`,
    src: img.src,
    alt: img.alt,
    title: img.caption,
    category: destination.isCruise
      ? 'Cruises'
      : destination.region === 'Domestic'
      ? 'India Domestic'
      : (destination.name as GalleryImage['category']),
  }));

  const breadcrumbs = [
    {
      name: destination.isCruise ? 'Cruises' : 'Holiday Packages',
      path: destination.isCruise ? '/cruises' : '/holidays',
    },
    { name: destination.name, path: destination.routePath },
  ];

  return (
    <>
      <SEO
        title={destination.seo.title}
        description={destination.seo.description}
        keywords={destination.seo.keywords}
        path={destination.routePath}
        ogImage={destination.seo.ogImage || destination.heroImage}
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Cinematic Destination Hero */}
      <section className="relative overflow-hidden bg-navy text-white py-16 sm:py-24 lg:py-28">
        <div className="absolute inset-0 z-0">
          <img
            src={destination.heroImage}
            alt={destination.heroAlt}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/75 to-navy/45"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-navy/60 px-3.5 py-1.5 backdrop-blur-sm">
              {destination.isCruise ? (
                <Anchor className="h-4 w-4 text-teal-300" aria-hidden="true" />
              ) : (
                <CountryFlag code={destination.flagCode} className="h-4 w-6" />
              )}
              <span className="text-xs font-bold uppercase tracking-wider text-teal-100">
                {destination.countryName}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {destination.name}{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                {destination.isCruise ? 'Enquiries' : 'Holidays'}
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {destination.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#169C48] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#12843C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href="#destination-enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-sunset-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-sunset-700"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Customize This Trip</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview & 3. Popular Attractions */}
      <section className="py-16 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                DESTINATION OVERVIEW
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
                Plan Your {destination.name} Experience
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink/85">
                {destination.overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {destination.verificationNotice && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-ocean/25 bg-skyblue/75 p-4 text-xs leading-relaxed text-ink sm:text-sm">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-ocean" aria-hidden="true" />
                  <p>{destination.verificationNotice}</p>
                </div>
              )}
            </ScrollReveal>

            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-extrabold text-navy mb-6">
                {destination.isCruise ? 'Cruise Experience Highlights' : 'Popular Attractions & Highlights'}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {destination.popularAttractions.map((attr, idx) => (
                  <ScrollReveal key={attr.title} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                      <span className="inline-block rounded-md bg-skyblue px-2.5 py-1 text-xs font-bold text-ocean">
                        Highlight 0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-heading text-base font-extrabold text-navy">
                        {attr.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {attr.description}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Destination Photo Gallery */}
      <section className="py-14 sm:py-18 bg-skyblue/45 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                PHOTO GALLERY
              </span>
              <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                {destination.name} in Focus
              </h2>
            </div>
            <p className="text-xs text-muted">
              Click any image to view larger destination photography
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {destination.galleryImages.map((item, idx) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy text-left shadow-soft focus-visible:ring-2 focus-visible:ring-ocean"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                />
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="absolute bottom-3.5 left-4 right-4 font-heading text-sm font-bold text-white">
                  {item.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Travel Experience Categories */}
      <section className="py-16 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
              EXPERIENCE STYLES
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
              Ways to Experience {destination.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Choose an inspiration category below when sharing your travel preferences with Buddy
              Journey Travel. Itineraries are discussed and tailored individually upon enquiry.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {destination.experienceCategories.map((cat, idx) => (
              <ScrollReveal key={cat.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold text-navy">{cat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{cat.description}</p>
                  </div>
                  <a
                    href="#destination-enquiry"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-ocean hover:text-sunset-600"
                  >
                    <span>Enquire About This Style</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customized Enquiry Form */}
      <section
        id="destination-enquiry"
        className="py-16 sm:py-20 bg-skyblue/45 border-y border-slate-200/80"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-ocean">
              TAILORED PLANNING
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
              Enquire for {destination.name}
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Share your preferred travel dates and requirements directly with our travel desk.
            </p>
          </div>

          {destination.isCruise ? (
            <CruiseEnquiryForm />
          ) : (
            <CustomizedTourForm defaultDestination={destination.name} />
          )}
        </div>
      </section>

      {/* 7. Related Visa Assistance */}
      {relatedVisa && (
        <section className="py-12 bg-navy text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 rounded-2xl border border-white/15 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <CountryFlag
                  code={relatedVisa.flagCode}
                  label={`${relatedVisa.destinationName} flag`}
                  className="mt-1 h-7 w-10"
                />
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
                    <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Related Visa &amp; Travel Authorization</span>
                  </div>
                  <h2 className="mt-1 font-heading text-xl font-extrabold text-white sm:text-2xl">
                    {relatedVisa.title}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                    {relatedVisa.shortDescription}
                  </p>
                </div>
              </div>

              <Link
                to={relatedVisa.routePath}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-sunset-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-sunset-700"
              >
                <span>Explore Visa Assistance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 8. FAQs */}
      <FAQSection
        items={destination.faqs}
        label={`${destination.name.toUpperCase()} FAQS`}
        title={`Questions About ${destination.name} Travel`}
        subtitle="Answers to common questions before submitting your travel enquiry."
      />

      {/* 9. Related Destinations */}
      <section className="py-16 bg-skyblue/35 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                CONTINUE EXPLORING
              </span>
              <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                More International Destinations
              </h2>
            </div>
            <Link
              to="/holidays"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-ocean hover:text-sunset-600"
            >
              <span>All Holidays</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedDestinations.map((rel) => (
              <DestinationCard key={rel.slug} destination={rel} />
            ))}
          </div>
        </div>
      </section>

      <TravelDisclaimer />

      <ImageLightbox
        images={galleryModalItems}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelectIndex={setLightboxIdx}
      />
    </>
  );
};
