import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import type { VisaFilterCategory } from '../../types';
import { VISA_SERVICES } from '../../config/visaServices';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { VisaSearch } from './VisaSearch';
import { VisaCard } from './VisaCard';

interface VisaServicesSectionProps {
  showHeadingLink?: boolean;
}

export const VisaServicesSection: React.FC<VisaServicesSectionProps> = ({
  showHeadingLink = true,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<VisaFilterCategory>('All Destinations');

  const filteredServices = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return VISA_SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All Destinations' ||
        service.filterCategory === selectedCategory;
      const matchesQuery =
        !normalized ||
        service.title.toLowerCase().includes(normalized) ||
        service.destinationName.toLowerCase().includes(normalized) ||
        service.serviceCategory.toLowerCase().includes(normalized) ||
        service.shortDescription.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <section
      id="visa-services"
      className="py-16 sm:py-20 lg:py-24 bg-skyblue/55 border-y border-ocean/10"
      aria-label="Visa and Travel Authorization Assistance"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="VISA & TRAVEL AUTHORIZATION ASSISTANCE"
            title={
              <>
                Your Passport to{' '}
                <span className="font-editorial font-semibold italic text-ocean">
                  New Possibilities
                </span>
              </>
            }
            subtitle="Explore visa and travel authorization assistance for your international travel requirements."
          />

          {showHeadingLink && (
            <ScrollReveal delay={0.1}>
              <Link
                to="/visa-services"
                className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-ocean"
              >
                <span>Open Visa Enquiry Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ScrollReveal>
          )}
        </div>

        <div className="mt-10">
          <VisaSearch
            query={query}
            onQueryChange={setQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            resultCount={filteredServices.length}
          />
        </div>

        {filteredServices.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((visa) => (
              <VisaCard key={visa.slug} visa={visa} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="font-heading text-lg font-bold text-navy">
              No matching visa destinations found for “{query}”
            </p>
            <p className="mt-2 text-sm text-muted">
              Try clearing your filter or reach out directly to our visa desk for destinations not listed above.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All Destinations');
              }}
              className="mt-4 rounded-lg bg-ocean px-4 py-2 text-sm font-bold text-white hover:bg-ocean-700"
            >
              Show All {VISA_SERVICES.length} Destinations
            </button>
          </div>
        )}

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-ocean/20 bg-white p-4 text-xs leading-relaxed text-ink/85 sm:text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-ocean" aria-hidden="true" />
          <p>
            <strong>Regulatory Note:</strong> Entry authorization formats (tourist visas,
            electronic visas, eVOA or pre-arrival registrations/declarations) vary depending on
            passport nationality, travel purpose and current government regulations. Buddy Journey
            Travel provides enquiry guidance and assistance only and does not issue visas or
            guarantee approval.
          </p>
        </div>
      </div>
    </section>
  );
};
