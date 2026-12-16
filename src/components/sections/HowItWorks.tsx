import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  ClipboardList,
  MessageSquare,
  CheckCircle2,
  Plane,
} from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../config/travelServices';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';

const STEP_ICONS = {
  MapPin,
  ClipboardList,
  MessageSquare,
  CheckCircle2,
};

export const HowItWorks: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-label="How Travel Planning Works"
      className="py-16 sm:py-20 lg:py-24 bg-warmwhite"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          label="HOW IT WORKS"
          title="Four Simple Steps From Idea to Departure"
          subtitle="A transparent enquiry process designed so you review every travel and visa detail before confirming."
        />

        <div className="relative mt-14">
          {/* Desktop Animated Flight Path SVG Connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 left-[12%] right-[12%] hidden lg:block"
          >
            <svg viewBox="0 0 900 40" className="w-full h-10 overflow-visible" fill="none">
              <motion.path
                d="M 10 20 Q 225 -10 450 20 T 890 20"
                stroke="#0077B6"
                strokeOpacity="0.35"
                strokeWidth="2.5"
                strokeDasharray="7 7"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, strokeDashoffset: 0 }
                    : { opacity: 0.15, strokeDashoffset: 180 }
                }
                whileInView={{ opacity: 1, strokeDashoffset: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
            </svg>
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-warmwhite p-1.5 text-sunset shadow-sm ring-1 ring-ocean/20"
            >
              <Plane className="h-4 w-4 rotate-45" aria-hidden="true" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[step.iconName];
              return (
                <ScrollReveal key={step.stepNumber} delay={idx * 0.08}>
                  <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:border-ocean/40">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-skyblue text-ocean">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-2xl font-extrabold text-ocean/25">
                        {step.stepNumber}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg font-extrabold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
