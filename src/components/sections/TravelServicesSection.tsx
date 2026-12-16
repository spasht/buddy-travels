import React from 'react';
import { CORE_TRAVEL_SERVICES } from '../../config/travelServices';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { ServiceCard } from './ServiceCard';

export const TravelServicesSection: React.FC = () => {
  return (
    <section
      id="travel-services"
      className="py-16 sm:py-20 lg:py-24 bg-warmwhite"
      aria-label="Core Travel Services"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="CORE TRAVEL SERVICES"
          title="Everything You Need for a Perfect Journey"
          subtitle="Comprehensive travel assistance spanning air tickets, hotel accommodations, customized international itineraries and visa support."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_TRAVEL_SERVICES.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 0.06}>
              <ServiceCard service={service} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
