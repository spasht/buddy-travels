import React from 'react';
import { Link } from 'react-router-dom';
import { Anchor, ArrowRight, MessageCircle, Compass, Users, Waves } from 'lucide-react';
import { CRUISE_FEATURE } from '../../config/cruiseServices';
import { ScrollReveal } from '../common/ScrollReveal';
import { buildWhatsAppUrl, formatCruiseEnquiryMessage } from '../../utils/whatsapp';

export const CruiseSection: React.FC = () => {
  const cruiseWhatsAppUrl = buildWhatsAppUrl(
    formatCruiseEnquiryMessage({
      cruiseDestination: 'Genting Cruise Singapore',
      preferredDate: 'To be discussed',
      guests: 'To be discussed',
    })
  );

  const featureIcons = [Anchor, Waves, Users, Compass];

  return (
    <section
      id="cruise-travel"
      aria-label="Cruise Travel Enquiries"
      className="relative overflow-hidden bg-navy py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Background Ocean Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src={CRUISE_FEATURE.heroImage}
          alt={CRUISE_FEATURE.heroAlt}
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/55"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-navy/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-teal-100">
                <Anchor className="h-3.5 w-3.5 text-sunset-400" aria-hidden="true" />
                <span>{CRUISE_FEATURE.label}</span>
              </div>

              <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {CRUISE_FEATURE.headingLine1}
                <span className="block font-editorial font-semibold italic text-gold-400">
                  {CRUISE_FEATURE.headingLine2}
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {CRUISE_FEATURE.description}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-teal-400" aria-hidden="true" />
                <span>Featured Offering: {CRUISE_FEATURE.title}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={cruiseWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-sunset-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-sunset-700 sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire About Cruises</span>
                </a>

                <Link
                  to="/cruises/genting-cruise-singapore"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-navy sm:text-base"
                >
                  <span>Plan My Cruise Holiday</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-5 max-w-xl text-xs leading-relaxed text-slate-300/90">
                {CRUISE_FEATURE.verificationNotice}
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {CRUISE_FEATURE.highlights.map((item, idx) => {
                const Icon = featureIcons[idx % featureIcons.length];
                return (
                  <ScrollReveal key={item.title} delay={idx * 0.07}>
                    <div className="flex items-start gap-4 rounded-xl border border-white/15 bg-navy/75 p-4 backdrop-blur-sm transition-colors hover:border-teal-400/50">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ocean/25 text-teal-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-sm font-bold text-white sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
