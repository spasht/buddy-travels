import React from 'react';
import {
  Globe2,
  Compass,
  FileCheck2,
  Plane,
  Ship,
  MessageCircle,
} from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../../config/travelServices';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';

const ICON_MAP = {
  Globe2,
  Compass,
  FileCheck2,
  Plane,
  Ship,
  MessageCircle,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      aria-label="Why Choose Buddy Journey Travel"
      className="py-16 sm:py-20 lg:py-24 bg-navy text-white relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-ocean/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-teal/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          theme="dark"
          align="center"
          label="WHY BUDDY JOURNEY TRAVEL"
          title={
            <>
              More Than a Trip.{' '}
              <span className="block font-editorial font-semibold italic text-gold-400 sm:inline">
                A Better Travel Experience.
              </span>
            </>
          }
          subtitle="Focused on clear guidance, tailored travel discussions and responsive direct communication."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_FEATURES.map((feature, idx) => {
            const Icon = ICON_MAP[feature.iconName];
            return (
              <ScrollReveal key={feature.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-white/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ocean/25 text-teal-300 ring-1 ring-white/15">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
