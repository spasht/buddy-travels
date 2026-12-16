import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { HOLIDAY_DESTINATIONS } from '../../config/destinations';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { DestinationCard } from './DestinationCard';

export const DestinationSection: React.FC = () => {
  return (
    <section
      id="destinations"
      className="py-16 sm:py-20 lg:py-24 bg-warmwhite"
      aria-label="International Holiday Destinations"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="EXPLORE THE WORLD"
            title={
              <>
                Extraordinary Destinations.
                <span className="block font-editorial font-semibold italic text-ocean">
                  Unforgettable Journeys.
                </span>
              </>
            }
            subtitle="Discover international travel experiences designed around your interests and travel preferences."
          />
          <ScrollReveal delay={0.1}>
            <Link
              to="/holidays"
              className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-bold text-navy shadow-sm transition-all hover:border-ocean hover:text-ocean"
            >
              <span>View All Destinations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Mobile Swipeable Showcase */}
        <div className="mt-10 md:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView={1.12}
            pagination={{ clickable: true }}
            className="pb-10"
          >
            {HOLIDAY_DESTINATIONS.map((destination) => (
              <SwiperSlide key={destination.slug} className="h-auto">
                <DestinationCard destination={destination} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="mt-12 hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {HOLIDAY_DESTINATIONS.map((destination, idx) => (
            <ScrollReveal key={destination.slug} delay={idx * 0.06}>
              <DestinationCard destination={destination} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
