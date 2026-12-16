import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { CustomizedTourForm } from '../forms/CustomizedTourForm';

export const CustomizedTourSection: React.FC = () => {
  return (
    <section
      id="customized-tours"
      className="py-16 sm:py-20 lg:py-24 bg-skyblue/45 border-b border-slate-200/80"
      aria-label="Customized Holiday Enquiry"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          label="CUSTOMIZED TOUR ENQUIRY"
          title="Your Dream Holiday, Your Way"
          subtitle="Tell us what your ideal holiday looks like, and connect with our team to discuss a customized travel plan."
        />

        <ScrollReveal delay={0.1} className="mt-10">
          <CustomizedTourForm />
        </ScrollReveal>
      </div>
    </section>
  );
};
