import React from 'react';
import { AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { SEO } from '../../components/common/SEO';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';

const TermsPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Terms and Conditions', path: '/terms-and-conditions' }];

  return (
    <>
      <SEO
        title="Terms and Conditions | Buddy Journey Travel"
        description="Terms and conditions governing the use of the Buddy Journey Travel enquiry website."
        path="/terms-and-conditions"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            {BUSINESS_CONFIG.name} — Enquiry Website Terms
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-8 text-sm leading-relaxed text-ink/90 sm:text-base">
        <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-950 sm:text-sm">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <p>{BUSINESS_CONFIG.legalNotice}</p>
        </div>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            1. Informational &amp; Enquiry Nature of Website
          </h2>
          <p className="mt-2">
            This website is operated as an informational and enquiry platform for{' '}
            {BUSINESS_CONFIG.name}. Submitting an enquiry form for holidays, flights, hotels,
            cruises or visa assistance does not constitute a confirmed booking, ticket issuance or
            official visa application.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            2. Availability, Pricing &amp; Confirmation
          </h2>
          <p className="mt-2">
            All flight options, accommodation availability, cruise sailings, package itineraries and
            applicable pricing are confirmed only after direct communication with our team and are
            subject to supplier availability and the respective third-party provider’s terms at the
            time of confirmation.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            3. Visa &amp; Travel Authorization Assistance
          </h2>
          <p className="mt-2">
            {BUSINESS_CONFIG.name} provides travel and visa documentation assistance only. Immigration
            policies, entry eligibility, processing timelines and government charges are established
            and modified solely by the relevant government authorities without prior notice.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            4. Booking, Cancellation &amp; Payment Terms
          </h2>
          <p className="mt-2">
            Specific payment schedules, airline or supplier change policies and cancellation/refund
            conditions depend on the confirmed service provider and are shared in writing at the
            time of booking confirmation. No generalized refund or cancellation terms are implied on
            this enquiry website.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">5. Contact Details</h2>
          <p className="mt-2">
            Questions regarding these terms may be directed to {BUSINESS_CONFIG.emails.general} or
            by calling {BUSINESS_CONFIG.phones.primary.display} /{' '}
            {BUSINESS_CONFIG.phones.secondary.display}.
          </p>
        </section>
      </article>
    </>
  );
};

export default TermsPage;
