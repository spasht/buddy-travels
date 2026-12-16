import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { getTodayInputDate } from '../../utils/dateFormatter';
import { hotelEnquirySchema, type HotelEnquiryValues } from '../../utils/validation';
import { formatHotelEnquiryMessage, openWhatsAppEnquiry } from '../../utils/whatsapp';

export const HotelEnquiryForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const today = getTodayInputDate();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<HotelEnquiryValues>({
    resolver: zodResolver(hotelEnquirySchema),
    defaultValues: {
      destination: '',
      checkInDate: '',
      checkOutDate: '',
      adults: 2,
      children: 0,
      rooms: 1,
      hotelCategory: 'Comfortable 4-Star Style Stay',
      budget: '',
      fullName: '',
      mobile: '',
      email: '',
      additionalRequirements: '',
    },
  });

  const checkInDate = watch('checkInDate');

  const onSubmit = (values: HotelEnquiryValues) => {
    const message = formatHotelEnquiryMessage(values);
    setSubmitted(true);
    openWhatsAppEnquiry(message);
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-navy placeholder:text-slate-400 transition-colors focus:border-ocean focus:bg-white focus:outline-none';
  const labelClass = 'block text-xs font-bold uppercase tracking-wider text-ink/85';
  const errorClass = 'mt-1 text-xs font-medium text-red-600';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated sm:p-8">
      <div className="mb-6 border-b border-slate-100 pb-5">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
          ACCOMMODATION ENQUIRY DESK
        </span>
        <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
          Find a Stay That Feels Right
        </h2>
        <p className="mt-2 text-sm text-muted">
          Tell us where you are heading, your dates and stay preferences so our travel desk can
          discuss suitable hotel options.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="htl-destination" className={labelClass}>
              Destination *
            </label>
            <input
              id="htl-destination"
              type="text"
              placeholder="e.g., Dubai Marina / Phuket / Singapore"
              {...register('destination')}
              className={inputClass}
            />
            {errors.destination && <p className={errorClass}>{errors.destination.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-checkIn" className={labelClass}>
              Check-in Date *
            </label>
            <input
              id="htl-checkIn"
              type="date"
              min={today}
              {...register('checkInDate')}
              className={inputClass}
            />
            {errors.checkInDate && <p className={errorClass}>{errors.checkInDate.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-checkOut" className={labelClass}>
              Check-out Date *
            </label>
            <input
              id="htl-checkOut"
              type="date"
              min={checkInDate || today}
              {...register('checkOutDate')}
              className={inputClass}
            />
            {errors.checkOutDate && <p className={errorClass}>{errors.checkOutDate.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-adults" className={labelClass}>
              Adults *
            </label>
            <input
              id="htl-adults"
              type="number"
              min={1}
              max={30}
              {...register('adults')}
              className={inputClass}
            />
            {errors.adults && <p className={errorClass}>{errors.adults.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-children" className={labelClass}>
              Children
            </label>
            <input
              id="htl-children"
              type="number"
              min={0}
              max={20}
              {...register('children')}
              className={inputClass}
            />
            {errors.children && <p className={errorClass}>{errors.children.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-rooms" className={labelClass}>
              Number of Rooms *
            </label>
            <input
              id="htl-rooms"
              type="number"
              min={1}
              max={20}
              {...register('rooms')}
              className={inputClass}
            />
            {errors.rooms && <p className={errorClass}>{errors.rooms.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-category" className={labelClass}>
              Preferred Hotel Category *
            </label>
            <select id="htl-category" {...register('hotelCategory')} className={inputClass}>
              <option value="Budget / Essential Comfort">Budget / Essential Comfort</option>
              <option value="Comfortable 4-Star Style Stay">Mid-Range / City Comfort</option>
              <option value="Upscale / Luxury Resort">Upscale / Resort Stay</option>
              <option value="Boutique / Beachfront">Boutique / Beachfront</option>
              <option value="Family Suite / Apartment">Family Suite / Apartment</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="htl-budget" className={labelClass}>
              Approximate Budget
            </label>
            <input
              id="htl-budget"
              type="text"
              placeholder="Optional — e.g., per night or total stay budget"
              {...register('budget')}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 border-t border-slate-100 pt-5">
          <div>
            <label htmlFor="htl-fullName" className={labelClass}>
              Full Name *
            </label>
            <input
              id="htl-fullName"
              type="text"
              placeholder="Your full name"
              {...register('fullName')}
              className={inputClass}
            />
            {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-mobile" className={labelClass}>
              Mobile Number *
            </label>
            <input
              id="htl-mobile"
              type="tel"
              placeholder="+91 9XXXXXXXXX"
              {...register('mobile')}
              className={inputClass}
            />
            {errors.mobile && <p className={errorClass}>{errors.mobile.message}</p>}
          </div>

          <div>
            <label htmlFor="htl-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="htl-email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="htl-notes" className={labelClass}>
            Additional Requirements
          </label>
          <textarea
            id="htl-notes"
            rows={3}
            placeholder="Near specific landmarks, meal preference, adjoining rooms..."
            {...register('additionalRequirements')}
            className={inputClass}
          />
        </div>

        {submitted && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-teal-500/30 bg-teal-50 px-4 py-3 text-xs font-semibold text-teal-700"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Your hotel enquiry has been prepared for WhatsApp. Accommodation availability and
              rates are confirmed upon enquiry.
            </span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-teal-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-teal-700"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire for Hotel Booking</span>
        </button>
      </form>
    </div>
  );
};
