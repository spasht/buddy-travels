import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, A11y } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Stamp,
  Globe2,
  Plane,
  Ship,
  ChevronLeft,
  ChevronRight,
  Instagram,
} from 'lucide-react';
import { INSTAGRAM_LINK } from '../../config/socialLinks';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

interface HeroSlide {
  image: string;
  alt: string;
  locationLabel: string;
  routePath: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: '/images/travel/dubai-skyline.webp',
    alt: 'Dubai skyline and Burj Khalifa illuminated at golden hour',
    locationLabel: 'Dubai, UAE',
    routePath: '/holidays/dubai',
  },
  {
    image: '/images/travel/vietnam-halong.webp',
    alt: 'Ha Long Bay limestone peaks and boats across emerald water in Vietnam',
    locationLabel: 'Ha Long Bay, Vietnam',
    routePath: '/holidays/vietnam',
  },
  {
    image: '/images/travel/thailand-beach.webp',
    alt: 'Tropical lagoon and limestone cliffs with longtail boats in Thailand',
    locationLabel: 'Phuket & Krabi, Thailand',
    routePath: '/holidays/thailand',
  },
  {
    image: '/images/travel/singapore-skyline.webp',
    alt: 'Marina Bay Sands and Singapore waterfront twilight skyline',
    locationLabel: 'Marina Bay, Singapore',
    routePath: '/holidays/singapore',
  },
  {
    image: '/images/travel/malaysia-skyline.webp',
    alt: 'Petronas Twin Towers and Kuala Lumpur skyline in Malaysia',
    locationLabel: 'Kuala Lumpur, Malaysia',
    routePath: '/holidays/malaysia',
  },
  {
    image: '/images/travel/cruise-ocean.webp',
    alt: 'Modern luxury cruise ship sailing on open ocean at sunset',
    locationLabel: 'Cruise Travel from Singapore',
    routePath: '/cruises/genting-cruise-singapore',
  },
];

const HERO_HIGHLIGHTS = [
  { label: 'International Holidays', icon: Globe2, to: '/holidays' },
  { label: 'Visa Assistance', icon: Stamp, to: '/visa-services' },
  { label: 'Flights & Hotels', icon: Plane, to: '/flights' },
  { label: 'Cruise Travel', icon: Ship, to: '/cruises' },
];

export const HeroSlider: React.FC = () => {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const currentSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  return (
    <section
      aria-label="Featured International Destinations"
      className="relative -mt-[76px] pt-[76px] min-h-[640px] sm:min-h-[680px] lg:min-h-[760px] w-full overflow-hidden bg-navy text-white"
    >
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination, A11y]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          loop
          autoplay={
            prefersReducedMotion
              ? false
              : {
                  delay: 5500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
          }
          onSwiper={setSwiperRef}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="h-full w-full"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.locationLabel} className="h-full w-full">
              <img
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
                className="hero-ken-burns h-full w-full object-cover object-center"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Rich multi-layer gradient scrim for guaranteed WCAG contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy/90 via-transparent to-navy/55"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-4 pt-8 pb-24 sm:px-6 sm:pt-16 sm:pb-36 lg:px-8 lg:pt-20 lg:pb-40">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-navy/55 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-sunset" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-100 sm:text-xs">
              YOUR TRAVEL BUDDY <span className="mx-1.5 text-gold-400">•</span> PLAN - BOOK - TRAVEL
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Your Next Adventure
            <span className="mt-1 block font-editorial font-bold text-gold-400">
              Starts Here.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-100/95 sm:text-lg"
          >
            Discover incredible destinations, customized holiday packages, visa assistance and
            unforgettable travel experiences with Buddy Journey Travel.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#destinations"
              className="inline-flex items-center gap-2 rounded-lg bg-sunset-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-sunset-700 hover:shadow-xl sm:text-base"
            >
              <span>Explore Holiday Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              to="/visa-services"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-navy sm:text-base"
            >
              <Stamp className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>Get Visa Assistance</span>
            </Link>
          </motion.div>

          {/* Compact Service Highlight Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-7 sm:mt-10 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
          >
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-navy/60 px-3.5 py-2 text-xs font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:border-teal-500/70 hover:bg-navy/85 sm:text-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </motion.div>
        </div>

        {/* Slide Controls & Current Destination Caption */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5 pr-14 sm:pr-0 sm:mt-10 sm:pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                Featured View:
              </span>
              <Link
                to={currentSlide.routePath}
                className="text-sm font-bold text-gold-400 transition-colors hover:text-white"
              >
                {currentSlide.locationLabel}
              </Link>
            </div>

            {INSTAGRAM_LINK && (
              <a
                href={INSTAGRAM_LINK.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={INSTAGRAM_LINK.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-navy/70 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm transition-all hover:border-sunset-400 hover:bg-white hover:text-navy"
              >
                <Instagram className="h-3.5 w-3.5 text-sunset-400" aria-hidden="true" />
                <span>{INSTAGRAM_LINK.handle || 'Instagram'}</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 mr-2">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.locationLabel}
                  type="button"
                  aria-label={`View slide ${i + 1}: ${s.locationLabel}`}
                  onClick={() => swiperRef?.slideToLoop(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeIndex ? 'w-7 bg-sunset' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => swiperRef?.slidePrev()}
              aria-label="Previous destination slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-navy/60 text-white transition-colors hover:bg-white hover:text-navy"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef?.slideNext()}
              aria-label="Next destination slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-navy/60 text-white transition-colors hover:bg-white hover:text-navy"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
