import React from 'react';
import { SEO } from '../../components/common/SEO';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { CustomizedTourForm } from '../../components/forms/CustomizedTourForm';
import { HowItWorks } from '../../components/sections/HowItWorks';
import { TravelDisclaimer } from '../../components/common/TravelDisclaimer';

const CustomizedToursPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Customized Tour Packages', path: '/customized-tours' }];

  return (
    <>
      <SEO
        title="Customized International Tour Packages | Buddy Journey Travel"
        description="Plan a customized international holiday for Dubai, Vietnam, Thailand, Singapore, Malaysia or cruise travel around your dates, preferences and budget."
        keywords={[
          'Customized international tours',
          'Custom holiday enquiry',
          'Bespoke international travel',
          'Buddy Journey Travel',
        ]}
        path="/customized-tours"
        ogImage="/images/travel/service-custom.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative overflow-hidden bg-navy py-16 sm:py-20 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/travel/service-custom.webp"
            alt="Evening twilight resort view representing customized tour planning"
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
              CUSTOMIZED HOLIDAY PLANNING
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Your Dream Holiday,{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                Your Way
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Tell us what your ideal holiday looks like, and connect with our team to discuss a
              customized travel plan tailored to your preferences.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-skyblue/45">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CustomizedTourForm />
        </div>
      </section>

      <HowItWorks />
      <TravelDisclaimer />
    </>
  );
};

export default CustomizedToursPage;
