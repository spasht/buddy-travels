import React from 'react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { AboutSection } from '../components/sections/AboutSection';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { HowItWorks } from '../components/sections/HowItWorks';
import { ContactSection } from '../components/sections/ContactSection';
import { TravelDisclaimer } from '../components/common/TravelDisclaimer';

const AboutPage: React.FC = () => {
  const breadcrumbs = [{ name: 'About Us', path: '/about' }];

  return (
    <>
      <SEO
        title="About Us | Buddy Journey Travel — International Travel & Visa Assistance"
        description="Meet Buddy Journey Travel. We assist travellers with international holiday enquiries, customized tours, visa assistance, flight tickets, hotel bookings and cruises."
        keywords={[
          'About Buddy Journey Travel',
          'International travel agency',
          'Visa assistance desk',
          'Customized holiday planning',
        ]}
        path="/about"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative overflow-hidden bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">
              ABOUT BUDDY JOURNEY TRAVEL
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Your Travel Buddy.{' '}
              <span className="font-editorial font-bold text-gold-400">
                Plan - Book - Travel.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Explore the World with Your Travel Buddy — dedicated personal guidance for
              international holidays, visa assistance, air tickets, hotels and cruise travel.
            </p>
          </div>
        </div>
      </section>

      <AboutSection isPage />
      <WhyChooseUs />
      <HowItWorks />
      <ContactSection />
      <TravelDisclaimer />
    </>
  );
};

export default AboutPage;
