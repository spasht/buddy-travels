import React from 'react';
import { HOLIDAY_DESTINATIONS } from '../config/destinations';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { DestinationCard } from '../components/destinations/DestinationCard';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { TravelDisclaimer } from '../components/common/TravelDisclaimer';
import { CustomizedTourSection } from '../components/sections/CustomizedTourSection';

const HolidaysPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Holiday Packages', path: '/holidays' }];

  return (
    <>
      <SEO
        title="International Holiday Packages & Destinations | Buddy Journey Travel"
        description="Browse international holiday destinations including Dubai, Vietnam, Thailand, Singapore, Malaysia and Genting Cruise Singapore with Buddy Journey Travel."
        keywords={[
          'International tour packages',
          'Dubai holiday packages',
          'Vietnam tour packages',
          'Thailand holiday packages',
          'Singapore tour packages',
          'Malaysia holiday packages',
        ]}
        path="/holidays"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative overflow-hidden bg-navy py-16 sm:py-20 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/travel/vietnam-halong.webp"
            alt="Ha Long Bay emerald bay coastline"
            className="h-full w-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/70"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">
              INTERNATIONAL HOLIDAYS
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Explore Extraordinary{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                Destinations
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Select a destination below to view inspiration highlights, photo galleries, related visa
              assistance and customized holiday enquiry options.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {HOLIDAY_DESTINATIONS.map((destination, idx) => (
              <ScrollReveal key={destination.slug} delay={idx * 0.05}>
                <DestinationCard destination={destination} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CustomizedTourSection />
      <TravelDisclaimer />
    </>
  );
};

export default HolidaysPage;
