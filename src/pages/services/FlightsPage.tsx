import React from 'react';
import { SEO } from '../../components/common/SEO';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FlightEnquiryForm } from '../../components/forms/FlightEnquiryForm';
import { HowItWorks } from '../../components/sections/HowItWorks';
import { TravelDisclaimer } from '../../components/common/TravelDisclaimer';

const FlightsPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Air Ticket Booking', path: '/flights' }];

  return (
    <>
      <SEO
        title="Flight Ticket Booking Enquiries | Buddy Journey Travel"
        description="Enquire for international and domestic flight tickets—One Way, Round Trip or Multi-City—directly with Buddy Journey Travel."
        keywords={[
          'Flight ticket booking',
          'International flight enquiry',
          'Multi-city flight booking assistance',
          'Buddy Journey Travel',
        ]}
        path="/flights"
        ogImage="/images/travel/service-flights.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative overflow-hidden bg-navy py-16 sm:py-20 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/travel/service-flights.webp"
            alt="Commercial aircraft wing gliding above sunset clouds"
            className="h-full w-full object-cover opacity-40"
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
              AIR TICKET ENQUIRY
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Find Your{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                Next Flight
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Enquire about international and domestic air tickets for One Way, Round Trip or
              Multi-City journeys. Our team reviews routes and discusses options directly with you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FlightEnquiryForm />
        </div>
      </section>

      <HowItWorks />
      <TravelDisclaimer />
    </>
  );
};

export default FlightsPage;
