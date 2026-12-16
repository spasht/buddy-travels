import React from 'react';
import { SEO } from '../../components/common/SEO';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { HotelEnquiryForm } from '../../components/forms/HotelEnquiryForm';
import { HowItWorks } from '../../components/sections/HowItWorks';
import { TravelDisclaimer } from '../../components/common/TravelDisclaimer';

const HotelsPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Hotel Booking', path: '/hotels' }];

  return (
    <>
      <SEO
        title="Hotel Booking Assistance & Stay Enquiries | Buddy Journey Travel"
        description="Explore hotel accommodation options tailored to your destination, check-in dates, room count and budget with Buddy Journey Travel."
        keywords={[
          'Hotel booking assistance',
          'International hotel enquiry',
          'Resort booking enquiry',
          'Buddy Journey Travel',
        ]}
        path="/hotels"
        ogImage="/images/travel/service-hotels.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative overflow-hidden bg-navy py-16 sm:py-20 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/travel/service-hotels.webp"
            alt="Luxury resort poolside terrace overlooking tropical foliage"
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
              ACCOMMODATION ENQUIRIES
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Find a Stay That{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                Feels Right
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Share your destination, stay dates, guest count and preferred accommodation style to
              discuss suitable hotel options with Buddy Journey Travel.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <HotelEnquiryForm />
        </div>
      </section>

      <HowItWorks />
      <TravelDisclaimer />
    </>
  );
};

export default HotelsPage;
