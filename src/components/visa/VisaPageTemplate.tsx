import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Mail,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import type { VisaServiceConfig } from '../../types';
import { BUSINESS_CONFIG } from '../../config/business';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { SEO } from '../common/SEO';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { CountryFlag } from '../common/CountryFlag';
import { ScrollReveal } from '../common/ScrollReveal';
import { TravelDisclaimer } from '../common/TravelDisclaimer';
import { VisaEnquiryForm } from '../forms/VisaEnquiryForm';
import { FAQSection } from '../sections/FAQSection';

interface VisaPageTemplateProps {
  visa: VisaServiceConfig;
}

export const VisaPageTemplate: React.FC<VisaPageTemplateProps> = ({ visa }) => {
  const breadcrumbs = [
    { name: 'Visa Services', path: '/visa-services' },
    { name: visa.title, path: visa.routePath },
  ];

  const quickWhatsAppHref = buildWhatsAppUrl(
    [
      'Hello Buddy Journey Travel,',
      '',
      `I would like to enquire about ${visa.title} (${visa.serviceCategory}).`,
      'Please share applicable requirements and the assistance process.',
      '',
      'Thank you.',
    ].join('\n')
  );

  return (
    <>
      <SEO
        title={visa.seo.title}
        description={visa.seo.description}
        keywords={visa.seo.keywords}
        path={visa.routePath}
        ogImage={visa.seo.ogImage || visa.heroImage}
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Destination-specific Hero */}
      <section className="relative overflow-hidden bg-navy text-white py-14 sm:py-20 lg:py-24">
        <div className="absolute inset-0 z-0">
          <img
            src={visa.heroImage}
            alt={visa.heroAlt}
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/75"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <CountryFlag
                code={visa.flagCode}
                label={`${visa.destinationName} flag`}
                className="h-4 w-6"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-teal-100">
                {visa.serviceCategory}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {visa.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              {visa.overview}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#visa-enquiry-form"
                className="inline-flex items-center gap-2 rounded-lg bg-sunset-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-sunset-700"
              >
                <span>Start Visa Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#169C48] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#12843C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Visa Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Content + Form */}
      <section className="py-14 sm:py-20 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Informational Guidance Column */}
            <div className="space-y-8 lg:col-span-6">
              {/* 4. Travel Authorization Info */}
              <ScrollReveal>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-ocean">
                    TRAVEL AUTHORIZATION OVERVIEW
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy">
                    Understanding {visa.destinationName} Entry Assistance
                  </h2>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                    {visa.authorizationInfo.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 5. Visa Enquiry Process */}
              <ScrollReveal delay={0.08}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                    ASSISTANCE PROCESS
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy">
                    How Our Visa Assistance Works
                  </h2>
                  <div className="mt-6 space-y-5">
                    {visa.enquiryProcess.map((step) => (
                      <div key={step.step} className="flex items-start gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-skyblue font-heading text-xs font-extrabold text-ocean">
                          0{step.step}
                        </span>
                        <div>
                          <h3 className="font-heading text-base font-bold text-navy">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 6. Important Considerations */}
              <ScrollReveal delay={0.12}>
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 text-amber-900">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                    <h2 className="font-heading text-lg font-extrabold">
                      Important Considerations
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-amber-950/90">
                    {visa.importantConsiderations.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300/70 bg-white/80 p-3.5 text-xs text-ink">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-ocean" aria-hidden="true" />
                    <p>
                      Buddy Journey Travel acts solely as a travel assistance and enquiry desk. We
                      are not an embassy, consulate or government visa-issuing authority.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* 9. Related Holiday & 10. Direct Visa Contact */}
              <div className="space-y-4">
                {visa.relatedHolidayPath && visa.relatedHolidayName && (
                  <div className="flex flex-col gap-4 rounded-2xl border border-ocean/20 bg-skyblue p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-ocean">
                        PAIR WITH YOUR HOLIDAY
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-extrabold text-navy">
                        Explore {visa.relatedHolidayName}
                      </h3>
                    </div>
                    <Link
                      to={visa.relatedHolidayPath}
                      className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-xs font-bold text-white hover:bg-ocean sm:text-sm"
                    >
                      <span>View Destination</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="font-heading text-base font-extrabold text-navy">
                    Direct Visa Assistance Contacts
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm">
                    <a
                      href={BUSINESS_CONFIG.phones.primary.href}
                      className="flex items-center gap-2 rounded-lg bg-warmwhite px-3.5 py-2.5 font-semibold text-navy hover:text-ocean"
                    >
                      <Phone className="h-4 w-4 text-teal-600" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.phones.primary.display}</span>
                    </a>
                    <a
                      href={BUSINESS_CONFIG.phones.secondary.href}
                      className="flex items-center gap-2 rounded-lg bg-warmwhite px-3.5 py-2.5 font-semibold text-navy hover:text-ocean"
                    >
                      <Phone className="h-4 w-4 text-teal-600" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.phones.secondary.display}</span>
                    </a>
                    <a
                      href={BUSINESS_CONFIG.emails.visaHref}
                      className="flex items-center gap-2 rounded-lg bg-warmwhite px-3.5 py-2.5 font-semibold text-navy hover:text-ocean sm:col-span-2"
                    >
                      <Mail className="h-4 w-4 text-sunset-600" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.emails.visa}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Visa Enquiry Form */}
            <div id="visa-enquiry-form" className="lg:col-span-6">
              <div className="lg:sticky lg:top-24">
                <VisaEnquiryForm defaultDestination={visa.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <FAQSection
        items={visa.faqs}
        label="VISA QUESTIONS"
        title={`Frequently Asked Questions: ${visa.destinationName}`}
        subtitle="Important notes regarding visa categories, eligibility verification and assistance."
      />

      <TravelDisclaimer />
    </>
  );
};
