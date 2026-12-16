import React from 'react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ContactSection } from '../components/sections/ContactSection';
import { FAQSection } from '../components/sections/FAQSection';
import { TravelDisclaimer } from '../components/common/TravelDisclaimer';

const ContactPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Contact Us', path: '/contact' }];

  return (
    <>
      <SEO
        title="Contact Us | Buddy Journey Travel — Phone, Email & WhatsApp Enquiries"
        description="Contact Buddy Journey Travel at +91 9990991474, +91 9725443380, buddydesk12@gmail.com or Visa.buddydesk12@gmail.com for holidays, visas, flights, hotels and cruises."
        keywords={[
          'Contact Buddy Journey Travel',
          'Travel agency phone number',
          'Visa enquiry email',
        ]}
        path="/contact"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy py-14 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">
              CONTACT OUR TRAVEL DESK
            </span>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Let’s Plan Your{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                Next Adventure
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Have a destination, visa question, flight route or hotel stay in mind? Reach Buddy
              Journey Travel directly through phone, email or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
      <FAQSection />
      <TravelDisclaimer />
    </>
  );
};

export default ContactPage;
