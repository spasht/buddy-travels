import React from 'react';
import { AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { SEO } from '../../components/common/SEO';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';

const PrivacyPolicyPage: React.FC = () => {
  const breadcrumbs = [{ name: 'Privacy Policy', path: '/privacy-policy' }];

  return (
    <>
      <SEO
        title="Privacy Policy | Buddy Journey Travel"
        description="Learn how Buddy Journey Travel handles enquiry form information, WhatsApp redirects and user privacy requests."
        path="/privacy-policy"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="dark" />
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-300">
            {BUSINESS_CONFIG.name} — Travel &amp; Visa Assistance Enquiry Platform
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
            1. Information Provided Through Enquiry Forms
          </h2>
          <p className="mt-2">
            When you complete an enquiry form on this website (for international holidays, customized
            tours, flight tickets, hotel bookings, cruise enquiries or visa assistance), you may
            voluntarily provide contact and trip planning details such as your full name, mobile
            number, email address, destination preferences, intended travel dates, passenger counts,
            passport nationality and country of residence.
          </p>
          <p className="mt-2">
            We intentionally do not request sensitive identity numbers (such as passport numbers or
            Aadhaar details), document scans, OTPs or payment card details through our website enquiry
            forms.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            2. Purpose of Collecting Information
          </h2>
          <p className="mt-2">
            The information you enter is used solely to format your travel or visa enquiry so that
            Buddy Journey Travel can respond to your request, discuss available travel options and
            share guidance relevant to your itinerary.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            3. WhatsApp Enquiry Redirection &amp; Email Links
          </h2>
          <p className="mt-2">
            Submitting an enquiry form generates a formatted summary message and opens WhatsApp (via{' '}
            <code>wa.me</code>) to send that message directly to Buddy Journey Travel’s enquiry
            number ({BUSINESS_CONFIG.phones.primary.display}), or lets you reach us via email (
            {BUSINESS_CONFIG.emails.general} / {BUSINESS_CONFIG.emails.visa}). This website does
            not store your personal enquiry submissions in browser <code>localStorage</code>.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">4. Third-Party Services</h2>
          <p className="mt-2">
            Once you proceed to WhatsApp, send an email or click an external service link, your
            communications are also subject to the privacy policies and terms of those respective
            platforms (such as WhatsApp or your email provider). Essential font and hosting delivery
            services may process standard technical network requests (such as IP headers) required
            to render pages securely.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">5. Data Retention</h2>
          <p className="mt-2">
            Enquiry details shared via WhatsApp, phone or email are retained by Buddy Journey Travel
            only as necessary to respond to your travel enquiry, fulfill requested travel
            arrangements or meet applicable legal requirements. Specific retention schedules remain
            configurable pending final business policy confirmation.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-navy">
            6. User Privacy Requests &amp; Contact Details
          </h2>
          <p className="mt-2">
            To request clarification, correction or deletion of enquiry details you have shared
            with us, please contact {BUSINESS_CONFIG.name} at{' '}
            <a href={BUSINESS_CONFIG.emails.generalHref} className="font-semibold text-ocean underline">
              {BUSINESS_CONFIG.emails.general}
            </a>{' '}
            or call {BUSINESS_CONFIG.phones.primary.display}.
          </p>
        </section>
      </article>
    </>
  );
};

export default PrivacyPolicyPage;
