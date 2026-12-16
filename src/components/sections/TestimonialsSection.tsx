import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { TESTIMONIALS } from '../../config/testimonials';
import { SectionHeading } from '../common/SectionHeading';

/**
 * Reusable Customer Testimonials section.
 * Automatically stays hidden until genuine customer reviews are added to src/config/testimonials.ts.
 */
export const TestimonialsSection: React.FC = () => {
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      aria-label="Customer Reviews"
      className="py-16 sm:py-20 lg:py-24 bg-warmwhite"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          label="CUSTOMER STORIES"
          title="Journeys Worth Sharing"
        />

        <div className="mt-12">
          <Swiper
            modules={[Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {TESTIMONIALS.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                  <div>
                    {typeof review.rating === 'number' && review.rating > 0 && (
                      <div className="mb-3 flex items-center gap-1 text-gold-500">
                        {Array.from({ length: Math.min(5, review.rating) }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                    )}
                    <p className="text-sm leading-relaxed text-ink/90">
                      “{review.reviewText}”
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    {review.customerPhoto && (
                      <img
                        src={review.customerPhoto}
                        alt={review.customerName}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <div className="font-heading text-sm font-bold text-navy">
                        {review.customerName}
                      </div>
                      <div className="text-xs text-muted">{review.destinationTravelled}</div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
