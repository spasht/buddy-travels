import React from 'react';
import { SEO } from '../../components/common/SEO';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { VisaServicesSection } from '../../components/visa/VisaServicesSection';
import { VisaEnquiryForm } from '../../components/forms/VisaEnquiryForm';
import { TravelDisclaimer } from '../../components/common/TravelDisclaimer';

const VisaServicesPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Visa Services', path: '/visa-services' }];

  return (
    <>
      <SEO
        title="Visa & Travel Authorization Services | Buddy Journey Travel"
        description="Explore tourist visa assistance, electronic visa guidance, Thailand eVOA and pre-arrival immigration assistance across 15 international destinations with Buddy Journey Travel."
        keywords={[
          'International visa services',
          'Dubai tourist visa assistance',
          'Vietnam visa assistance',
          'Thailand eVOA assistance',
          'Singapore visa assistance',
          'Buddy Journey Travel',
        ]}
        path="/visa-services"
        ogImage="/images/travel/service-visa.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative overflow-hidden bg-navy py-16 sm:py-20 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/travel/service-visa.webp"
            alt="Passports and international boarding passes"
            className="h-full w-full object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/75"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">
              VISA &amp; TRAVEL AUTHORIZATION SERVICES
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Your Passport to{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                New Possibilities
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Browse all 15 supported destinations below, verify which visa or pre-arrival format
              applies to your travel plans, or submit a direct visa assistance enquiry.
            </p>
          </div>
        </div>
      </section>

      <VisaServicesSection showHeadingLink={false} />

      <section className="py-16 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <VisaEnquiryForm />
        </div>
      </section>

      <TravelDisclaimer />
    </>
  );
};

export default VisaServicesPage;
