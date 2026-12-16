import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Compass, Stamp, Plane } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';

const ABOUT_HIGHLIGHTS = [
  { label: 'International Travel Destinations', icon: Globe2 },
  { label: 'Customized Holiday Enquiries', icon: Compass },
  { label: 'Visa Assistance', icon: Stamp },
  { label: 'Flight & Hotel Booking Assistance', icon: Plane },
];

export const AboutSection: React.FC<{ isPage?: boolean }> = ({ isPage = false }) => {
  return (
    <section
      id="about"
      aria-label="About Buddy Journey Travel"
      className="py-16 sm:py-20 lg:py-24 bg-warmwhite"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <ScrollReveal direction="left" className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl shadow-elevated">
              <img
                src="/images/travel/about-travel.webp"
                alt="Infinity pool overlooking calm turquoise ocean waters and tropical palms"
                loading="lazy"
                className="aspect-[14/10] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-navy/50 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto rounded-xl border border-white/25 bg-navy/85 px-5 py-4 text-white backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
                  Buddy Journey Travel
                </p>
                <p className="mt-1 font-editorial text-lg italic text-white">
                  “Your Journey. Our Expertise.”
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-6">
            <SectionHeading
              label="MEET YOUR TRAVEL BUDDY"
              title={
                <>
                  Making the World
                  <span className="block font-editorial font-semibold italic text-ocean">
                    More Accessible.
                  </span>
                </>
              }
            />

            <ScrollReveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-ink/85 sm:text-lg">
                Buddy Journey Travel brings international holidays, visa assistance, flight tickets,
                hotel bookings and customized tour packages together under one roof. Whether you
                are planning a family holiday, exploring a new destination or preparing for an
                international journey, we help you discuss travel options based on your
                requirements.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-skyblue text-ocean">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-bold text-navy">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-ocean"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {!isPage && (
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-navy transition-colors hover:border-ocean hover:text-ocean"
                  >
                    <span>Learn More About Us</span>
                  </Link>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
