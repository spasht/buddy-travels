import React from 'react';
import { Link } from 'react-router-dom';
import { Anchor, ArrowRight, MessageCircle, AlertCircle } from 'lucide-react';
import { CRUISE_FEATURE } from '../config/cruiseServices';
import { buildWhatsAppUrl, formatCruiseEnquiryMessage } from '../utils/whatsapp';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { CruiseEnquiryForm } from '../components/forms/CruiseEnquiryForm';
import { TravelDisclaimer } from '../components/common/TravelDisclaimer';

const CruisesPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Cruises', path: '/cruises' }];
  const whatsappUrl = buildWhatsAppUrl(
    formatCruiseEnquiryMessage({
      cruiseDestination: 'Genting Cruise Singapore',
      preferredDate: 'To be discussed',
      guests: 'To be discussed',
    })
  );

  return (
    <>
      <SEO
        title="Singapore Cruise Holidays & Enquiries | Buddy Journey Travel"
        description="Explore Genting Cruise Singapore and ocean cruise holiday enquiries from Singapore with Buddy Journey Travel."
        keywords={[
          'Singapore cruise holidays',
          'Genting Cruise Singapore enquiry',
          'Cruise travel enquiries',
          'Buddy Journey Travel',
        ]}
        path="/cruises"
        ogImage="/images/travel/cruise-ocean.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative overflow-hidden bg-navy py-16 sm:py-24 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={CRUISE_FEATURE.heroImage}
            alt={CRUISE_FEATURE.heroAlt}
            className="h-full w-full object-cover opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/50"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/35 bg-navy/70 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-teal-100">
              <Anchor className="h-3.5 w-3.5 text-sunset-400" aria-hidden="true" />
              <span>{CRUISE_FEATURE.label}</span>
            </span>

            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {CRUISE_FEATURE.headingLine1}{' '}
              <span className="font-editorial font-semibold italic text-gold-400">
                {CRUISE_FEATURE.headingLine2}
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {CRUISE_FEATURE.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#169C48] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#12843C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire About Cruises</span>
              </a>
              <Link
                to="/cruises/genting-cruise-singapore"
                className="inline-flex items-center gap-2 rounded-lg bg-sunset-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-sunset-700"
              >
                <span>Explore Genting Cruise Singapore</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <ScrollReveal>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                  SINGAPORE CRUISE ENQUIRIES
                </span>
                <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
                  Genting Cruise Singapore &amp; Ocean Travel
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                  Whether planning a family vacation at sea, a celebratory group getaway or a
                  combined Singapore city-and-cruise trip, our travel desk coordinates flights,
                  pre/post-cruise stays and Singapore visa enquiries alongside your cruise request.
                </p>

                <div className="mt-6 flex items-start gap-3 rounded-xl border border-ocean/25 bg-skyblue p-4 text-xs leading-relaxed text-ink sm:text-sm">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-ocean" aria-hidden="true" />
                  <p>{CRUISE_FEATURE.verificationNotice}</p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-2 gap-4">
                {CRUISE_FEATURE.gallery.map((img) => (
                  <div
                    key={img.caption}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <p className="px-3 py-2 text-xs font-bold text-navy">{img.caption}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <CruiseEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <TravelDisclaimer />
    </>
  );
};

export default CruisesPage;
