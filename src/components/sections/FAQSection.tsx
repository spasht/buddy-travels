import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../../types';
import { GENERAL_FAQS } from '../../config/travelServices';
import { SectionHeading } from '../common/SectionHeading';

interface FAQSectionProps {
  items?: FAQItem[];
  title?: string;
  label?: string;
  subtitle?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  items = GENERAL_FAQS,
  title = 'Everything You Need to Know',
  label = 'FREQUENTLY ASKED QUESTIONS',
  subtitle = 'Clear answers about our holiday enquiries, visa assistance process, flights, hotels and cruise travel planning.',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-16 sm:py-20 lg:py-24 bg-warmwhite"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" label={label} title={title} subtitle={subtitle} />

        <div className="mt-10 space-y-3">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-button-${idx}`;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-ocean/40 bg-white shadow-soft'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-navy sm:px-6 sm:py-5 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ocean transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={
                        prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }
                      }
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-100 px-5 pt-3 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
