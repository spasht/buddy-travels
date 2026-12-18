import React from 'react';
import { Phone, Mail, MessageCircle, Stamp, ArrowUpRight, MapPin, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { INSTAGRAM_LINK } from '../../config/socialLinks';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';

export const ContactSection: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section
      id="contact"
      aria-label="Contact Buddy Journey Travel"
      className="py-16 sm:py-20 lg:py-24 bg-skyblue/45 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          label="CONNECT WITH US"
          title="Let’s Plan Your Next Adventure"
          subtitle={`Reach ${BUSINESS_CONFIG.name} directly by phone, email or WhatsApp to discuss holidays, visas, flights, hotels and cruise travel.`}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Call Us */}
          <ScrollReveal delay={0}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-skyblue text-ocean">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-extrabold text-navy">Call Us</h3>
                <p className="mt-1.5 text-sm text-muted">
                  Speak directly with our travel desk for holiday and booking enquiries.
                </p>
              </div>

              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                <a
                  href={BUSINESS_CONFIG.phones.primary.href}
                  className="flex items-center justify-between rounded-lg bg-warmwhite px-3 py-2 text-sm font-bold text-navy transition-colors hover:bg-skyblue hover:text-ocean"
                >
                  <span>{BUSINESS_CONFIG.phones.primary.display}</span>
                  <ArrowUpRight className="h-4 w-4 text-ocean" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_CONFIG.phones.secondary.href}
                  className="flex items-center justify-between rounded-lg bg-warmwhite px-3 py-2 text-sm font-bold text-navy transition-colors hover:bg-skyblue hover:text-ocean"
                >
                  <span>{BUSINESS_CONFIG.phones.secondary.display}</span>
                  <ArrowUpRight className="h-4 w-4 text-ocean" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: General Travel Enquiries */}
          <ScrollReveal delay={0.06}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-extrabold text-navy">
                  General Travel Enquiries
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Send your holiday, flight, hotel or cruise requirements by email.
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <a
                  href={BUSINESS_CONFIG.emails.generalHref}
                  className="flex items-center justify-between gap-2 rounded-lg bg-warmwhite px-3 py-2.5 text-xs font-bold text-navy transition-colors hover:bg-teal-50 hover:text-teal-700"
                >
                  <span>{BUSINESS_CONFIG.emails.general}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3: Visa Assistance */}
          <ScrollReveal delay={0.12}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sunset-50 text-sunset-600">
                  <Stamp className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-extrabold text-navy">
                  Visa Assistance
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Dedicated desk for tourist visas, e-visas and pre-immigration enquiries.
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <a
                  href={BUSINESS_CONFIG.emails.visaHref}
                  className="flex items-center justify-between gap-2 rounded-lg bg-warmwhite px-3 py-2.5 text-xs font-bold text-navy transition-colors hover:bg-sunset-50 hover:text-sunset-700"
                >
                  <span>{BUSINESS_CONFIG.emails.visa}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-sunset-600" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 4: WhatsApp */}
          <ScrollReveal delay={0.18}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-teal-600/30 bg-navy p-6 text-white shadow-elevated">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#169C48] text-white">
                  <MessageCircle className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-extrabold text-white">WhatsApp Desk</h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Message us directly on WhatsApp ({BUSINESS_CONFIG.phones.primary.display}) for
                  fast travel discussions.
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#169C48] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#12843C]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Follow Us on Instagram */}
        {INSTAGRAM_LINK && (
          <ScrollReveal delay={0.22}>
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sunset-50 text-sunset-600">
                  <Instagram className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ocean">
                    FOLLOW US ON INSTAGRAM
                  </p>
                  <h3 className="font-heading text-base font-extrabold text-navy sm:text-lg">
                    {INSTAGRAM_LINK.handle}
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Explore travel inspiration, destination updates and enquiry highlights with Buddy Journey Travel.
                  </p>
                </div>
              </div>

              <a
                href={INSTAGRAM_LINK.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={INSTAGRAM_LINK.label}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-sunset-600"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Follow {INSTAGRAM_LINK.handle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>
        )}

        {/* Configurable Address Block: hidden unless provided */}
        {BUSINESS_CONFIG.address && (
          <div className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm text-navy">
            <MapPin className="h-4 w-4 text-ocean" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.address}</span>
          </div>
        )}
      </div>
    </section>
  );
};
