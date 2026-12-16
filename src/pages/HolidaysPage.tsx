import React from 'react';
import {
  DOMESTIC_DESTINATIONS,
  INTERNATIONAL_DESTINATIONS,
} from '../config/destinations';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { DestinationCard } from '../components/destinations/DestinationCard';
import { SectionHeading } from '../components/common/SectionHeading';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { TravelDisclaimer } from '../components/common/TravelDisclaimer';
import { CustomizedTourSection } from '../components/sections/CustomizedTourSection';

const HolidaysPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Holiday Packages', path: '/holidays' }];

  return (
    <>
      <SEO
        title="International & Domestic Holiday Packages | Buddy Journey Travel"
        description="Browse international holidays (Dubai, Vietnam, Thailand, Singapore, Malaysia, Almaty, Baku, Uzbekistan, Georgia, Armenia, Maldives, Mauritius, Singapore Cruises) and domestic India holidays (Gujarat, Rajasthan, Andaman & Nicobar, Himachal Pradesh, Lakshadweep, Goa, Kerala)."
        keywords={[
          'International tour packages',
          'Domestic India holiday packages',
          'Almaty Kazakhstan Baku Azerbaijan',
          'Georgia Armenia Maldives Mauritius',
          'Goa Kerala Rajasthan Gujarat Himachal',
          'Andaman Nicobar Lakshadweep',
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
              INTERNATIONAL &amp; DOMESTIC HOLIDAYS
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Explore Extraordinary{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                Destinations
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Select an international or domestic destination below to explore attraction
              highlights, galleries, visa assistance links and customized enquiry options.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#international"
                className="rounded-lg bg-white/10 border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-navy sm:text-sm"
              >
                International ({INTERNATIONAL_DESTINATIONS.length})
              </a>
              <a
                href="#domestic"
                className="rounded-lg bg-white/10 border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-navy sm:text-sm"
              >
                Domestic India ({DOMESTIC_DESTINATIONS.length})
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="international" className="py-16 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="INTERNATIONAL DESTINATIONS"
            title="Across Asia, Eurasia, Islands & Ocean Cruises"
            subtitle="Dubai, Southeast Asia, Central Asia, Caucasus, Indian Ocean islands and Genting Cruise Singapore."
          />

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {INTERNATIONAL_DESTINATIONS.map((destination, idx) => (
              <ScrollReveal key={destination.slug} delay={(idx % 3) * 0.05}>
                <DestinationCard destination={destination} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="domestic" className="py-16 sm:py-20 bg-skyblue/45 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="DOMESTIC INDIA HOLIDAYS"
            title="Discover India’s Iconic Landscapes"
            subtitle="Gujarat, Rajasthan, Andaman & Nicobar, Himachal Pradesh, Lakshadweep, Goa and Kerala."
          />

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {DOMESTIC_DESTINATIONS.map((destination, idx) => (
              <ScrollReveal key={destination.slug} delay={(idx % 3) * 0.05}>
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
