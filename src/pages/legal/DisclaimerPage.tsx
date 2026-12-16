import React from 'react';
import { ShieldAlert, AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { SEO } from '../../components/common/SEO';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';

const DisclaimerPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Disclaimer', path: '/disclaimer' }];

  return (
    <>
      <SEO
        title="Travel & Visa Disclaimer | Buddy Journey Travel"
        description="Official travel booking enquiry and visa assistance disclaimer for Buddy Journey Travel."
        path="/disclaimer"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Travel &amp; Visa Disclaimer
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Important Regulatory &amp; Service Transparency Notice
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-8 text-sm leading-relaxed text-ink/90 sm:text-base">
        <div className="rounded-2xl border border-ocean/25 bg-skyblue p-6 text-navy">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-ocean" aria-hidden="true" />
            <p className="font-medium leading-relaxed">{BUSINESS_CONFIG.disclaimer}</p>
          </div>
        </div>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            Independent Travel &amp; Visa Assistance Agency
          </h2>
          <p className="mt-2">
            {BUSINESS_CONFIG.name} is an independent travel agency offering travel enquiry support
            and visa &amp; travel authorization assistance. We are not affiliated with any embassy,
            consulate, ministry or official government immigration authority, nor do we issue visas
            or grant border entry permissions.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            Verification of Entry &amp; Cruise Information
          </h2>
          <p className="mt-2">
            Visa formats (such as tourist visas, e-visas, eVOA or pre-arrival registrations and
            declarations) depend on passport nationality, passport type, travel purpose and current
            official immigration rules. Similarly, cruise operators, ship deployments and sailing
            calendars are verified individually at the time of your enquiry.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">Photography Notice</h2>
          <p className="mt-2">
            Destination and travel photographs displayed across this website represent the respective
            international locations and travel themes for inspiration only and are not presented as
            customer photographs or confirmed hotel room/itinerary depictions.
          </p>
        </section>

        <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-950 sm:text-sm">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <p>{BUSINESS_CONFIG.legalNotice}</p>
        </div>
      </article>
    </>
  );
};

export default DisclaimerPage;
