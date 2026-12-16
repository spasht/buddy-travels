import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, MapPin, Anchor } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import {
  DOMESTIC_DESTINATIONS,
  HOLIDAY_DESTINATIONS,
  INTERNATIONAL_DESTINATIONS,
} from '../../config/destinations';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { DestinationCard } from './DestinationCard';

type DestinationTab = 'International' | 'Domestic' | 'Cruises' | 'All';

export const DestinationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DestinationTab>('International');
  const [expandedAll, setExpandedAll] = useState(false);

  const filteredDestinations = useMemo(() => {
    if (activeTab === 'International') {
      return INTERNATIONAL_DESTINATIONS;
    }
    if (activeTab === 'Domestic') {
      return DOMESTIC_DESTINATIONS;
    }
    if (activeTab === 'Cruises') {
      return HOLIDAY_DESTINATIONS.filter((d) => d.isCruise);
    }
    return expandedAll ? HOLIDAY_DESTINATIONS : HOLIDAY_DESTINATIONS.slice(0, 9);
  }, [activeTab, expandedAll]);

  const tabs: { id: DestinationTab; label: string; count: number; icon: React.ComponentType<{ className?: string }> }[] = [
    {
      id: 'International',
      label: 'International Holidays',
      count: INTERNATIONAL_DESTINATIONS.length,
      icon: Globe2,
    },
    {
      id: 'Domestic',
      label: 'Domestic India',
      count: DOMESTIC_DESTINATIONS.length,
      icon: MapPin,
    },
    {
      id: 'Cruises',
      label: 'Cruises',
      count: HOLIDAY_DESTINATIONS.filter((d) => d.isCruise).length,
      icon: Anchor,
    },
    {
      id: 'All',
      label: 'All Destinations',
      count: HOLIDAY_DESTINATIONS.length,
      icon: Globe2,
    },
  ];

  return (
    <section
      id="destinations"
      className="py-16 sm:py-20 lg:py-24 bg-warmwhite"
      aria-label="Holiday Destinations"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="EXPLORE THE WORLD & INDIA"
            title={
              <>
                Extraordinary Destinations.
                <span className="block font-editorial font-semibold italic text-ocean">
                  Unforgettable Journeys.
                </span>
              </>
            }
            subtitle="Discover international and domestic travel experiences designed around your interests and travel preferences."
          />
          <ScrollReveal delay={0.1}>
            <Link
              to="/holidays"
              className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-bold text-navy shadow-sm transition-all hover:border-ocean hover:text-ocean"
            >
              <span>View All {HOLIDAY_DESTINATIONS.length} Destinations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter holiday destinations by region"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'All') setExpandedAll(true);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-ink hover:border-ocean/50 hover:text-ocean'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${isActive ? 'text-gold-400' : 'text-ocean'}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${
                    isActive ? 'bg-white/15 text-white' : 'bg-skyblue text-ocean-700'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Swipeable Showcase */}
        <div className="mt-8 md:hidden">
          <Swiper
            key={activeTab}
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView={1.12}
            pagination={{ clickable: true }}
            className="pb-10"
          >
            {filteredDestinations.map((destination) => (
              <SwiperSlide key={destination.slug} className="h-auto">
                <DestinationCard destination={destination} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="mt-10 hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredDestinations.map((destination) => (
            <DestinationCard key={destination.slug} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
};
