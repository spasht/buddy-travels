import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  MessageCircle,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { getTodayInputDate } from '../../utils/dateFormatter';
import { customizedTourSchema, type CustomizedTourValues } from '../../utils/validation';
import { formatCustomizedTourMessage, openWhatsAppEnquiry } from '../../utils/whatsapp';

import { INTERNATIONAL_DESTINATIONS, DOMESTIC_DESTINATIONS } from '../../config/destinations';

interface CustomizedTourFormProps {
  defaultDestination?: string;
}

const STEPS = [
  { number: 1, title: 'Destination', icon: MapPin },
  { number: 2, title: 'Preferences', icon: SlidersHorizontal },
  { number: 3, title: 'Review & Contact', icon: UserCheck },
];

export const CustomizedTourForm: React.FC<CustomizedTourFormProps> = ({
  defaultDestination = 'Dubai',
}) => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const today = getTodayInputDate();

  const {
    register,
    trigger,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomizedTourValues>({
    resolver: zodResolver(customizedTourSchema),
    defaultValues: {
      destination: defaultDestination,
      departureCity: '',
      preferredDate: '',
      flexibleDates: true,
      adults: 2,
      children: 0,
      duration: '5–7 Days',
      travelType: 'Family',
      budget: '',
      hotelPreference: '',
      additionalRequirements: '',
      fullName: '',
      mobile: '',
      email: '',
      consent: false,
    },
  });

  const allValues = watch();

  const handleNext = async () => {
    if (step === 1) {
      const valid = await trigger(['destination', 'departureCity', 'preferredDate']);
      if (valid) setStep(2);
    } else if (step === 2) {
      const valid = await trigger(['adults', 'children', 'duration', 'travelType']);
      if (valid) setStep(3);
    }
  };

  const onSubmit = (values: CustomizedTourValues) => {
    const message = formatCustomizedTourMessage({
      ...values,
      budget: values.budget || '',
      hotelPreference: values.hotelPreference || '',
    });
    setSubmitted(true);
    openWhatsAppEnquiry(message);
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-navy placeholder:text-slate-400 transition-colors focus:border-ocean focus:bg-white focus:outline-none';
  const labelClass = 'block text-xs font-bold uppercase tracking-wider text-ink/85';
  const errorClass = 'mt-1 text-xs font-medium text-red-600';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated sm:p-8 lg:p-10">
      {/* Progress Indicator */}
      <div className="mb-8" aria-label="Form progress">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            const isCompleted = step > item.number;
            const isCurrent = step === item.number;
            return (
              <div
                key={item.number}
                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
                  isCurrent
                    ? 'border-ocean bg-skyblue text-navy'
                    : isCompleted
                    ? 'border-teal-500/40 bg-teal-50 text-teal-700'
                    : 'border-slate-200 bg-slate-50 text-muted'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isCurrent
                      ? 'bg-ocean text-white'
                      : isCompleted
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : item.number}
                </span>
                <div className="min-w-0">
                  <div className="hidden sm:flex items-center gap-1 text-xs font-bold truncate">
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.title}</span>
                  </div>
                  <div className="sm:hidden text-[11px] font-bold truncate">
                    {item.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="tour-destination" className={labelClass}>
                    Preferred Destination *
                  </label>
                  <select
                    id="tour-destination"
                    {...register('destination')}
                    className={inputClass}
                  >
                    <optgroup label="International Destinations">
                      {INTERNATIONAL_DESTINATIONS.filter((d) => !d.isCruise).map((d) => (
                        <option key={d.slug} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                      <option value="Cruise Holiday">Cruise Holiday (Singapore)</option>
                    </optgroup>
                    <optgroup label="Domestic (India) Destinations">
                      {DOMESTIC_DESTINATIONS.map((d) => (
                        <option key={d.slug} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Flexible Options">
                      <option value="Other Destination">Other Destination</option>
                      <option value="Help Me Choose">Help Me Choose</option>
                    </optgroup>
                  </select>
                  {errors.destination && (
                    <p className={errorClass}>{errors.destination.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="tour-departureCity" className={labelClass}>
                    Departure City *
                  </label>
                  <input
                    id="tour-departureCity"
                    type="text"
                    placeholder="e.g., Delhi, Mumbai, Bengaluru"
                    {...register('departureCity')}
                    className={inputClass}
                  />
                  {errors.departureCity && (
                    <p className={errorClass}>{errors.departureCity.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="tour-preferredDate" className={labelClass}>
                    Preferred Travel Date *
                  </label>
                  <input
                    id="tour-preferredDate"
                    type="date"
                    min={today}
                    {...register('preferredDate')}
                    className={inputClass}
                  />
                  {errors.preferredDate && (
                    <p className={errorClass}>{errors.preferredDate.message}</p>
                  )}
                </div>

                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer rounded-lg border border-slate-200 bg-skyblue/40 px-4 py-2.5 w-full">
                    <input
                      type="checkbox"
                      {...register('flexibleDates')}
                      className="h-4 w-4 rounded border-slate-300 text-ocean focus:ring-ocean"
                    />
                    <span className="text-sm font-medium text-navy">
                      My travel dates are flexible (+/- a few days)
                    </span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label htmlFor="tour-adults" className={labelClass}>
                    Number of Adults *
                  </label>
                  <input
                    id="tour-adults"
                    type="number"
                    min={1}
                    max={50}
                    {...register('adults')}
                    className={inputClass}
                  />
                  {errors.adults && <p className={errorClass}>{errors.adults.message}</p>}
                </div>

                <div>
                  <label htmlFor="tour-children" className={labelClass}>
                    Number of Children
                  </label>
                  <input
                    id="tour-children"
                    type="number"
                    min={0}
                    max={30}
                    {...register('children')}
                    className={inputClass}
                  />
                  {errors.children && <p className={errorClass}>{errors.children.message}</p>}
                </div>

                <div>
                  <label htmlFor="tour-duration" className={labelClass}>
                    Preferred Trip Duration *
                  </label>
                  <input
                    id="tour-duration"
                    type="text"
                    placeholder="e.g., 5 Nights / 6 Days"
                    {...register('duration')}
                    className={inputClass}
                  />
                  {errors.duration && <p className={errorClass}>{errors.duration.message}</p>}
                </div>

                <div>
                  <label htmlFor="tour-travelType" className={labelClass}>
                    Travel Type *
                  </label>
                  <select
                    id="tour-travelType"
                    {...register('travelType')}
                    className={inputClass}
                  >
                    <option value="Family">Family</option>
                    <option value="Couple">Couple</option>
                    <option value="Friends">Friends</option>
                    <option value="Solo">Solo</option>
                    <option value="Group">Group</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="tour-budget" className={labelClass}>
                    Approximate Budget
                  </label>
                  <input
                    id="tour-budget"
                    type="text"
                    placeholder="Optional (e.g., per person or total)"
                    {...register('budget')}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="tour-hotelPref" className={labelClass}>
                    Hotel Preferences
                  </label>
                  <input
                    id="tour-hotelPref"
                    type="text"
                    placeholder="e.g., Central city stay / Resort"
                    {...register('hotelPreference')}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tour-notes" className={labelClass}>
                  Additional Requirements
                </label>
                <textarea
                  id="tour-notes"
                  rows={3}
                  placeholder="Share sightseeing interests, flight needs, visa assistance or special requests..."
                  {...register('additionalRequirements')}
                  className={inputClass}
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Review Summary */}
              <div className="rounded-xl border border-ocean/20 bg-skyblue/60 p-4 sm:p-5">
                <h4 className="font-heading text-sm font-extrabold uppercase tracking-wider text-navy">
                  Review Your Travel Enquiry Summary
                </h4>
                <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2 sm:text-sm">
                  <div>
                    <dt className="inline font-semibold text-muted">Destination: </dt>
                    <dd className="inline font-bold text-navy">{allValues.destination}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-muted">Departure City: </dt>
                    <dd className="inline font-bold text-navy">{allValues.departureCity}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-muted">Travel Date: </dt>
                    <dd className="inline font-bold text-navy">
                      {allValues.preferredDate}{' '}
                      {allValues.flexibleDates ? '(Flexible)' : '(Fixed)'}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-muted">Travellers: </dt>
                    <dd className="inline font-bold text-navy">
                      {allValues.adults} Adult(s), {allValues.children} Child(ren) •{' '}
                      {allValues.travelType}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-muted">Duration: </dt>
                    <dd className="inline font-bold text-navy">{allValues.duration}</dd>
                  </div>
                  {allValues.hotelPreference && (
                    <div>
                      <dt className="inline font-semibold text-muted">Stay Preference: </dt>
                      <dd className="inline font-bold text-navy">{allValues.hotelPreference}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="tour-fullName" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="tour-fullName"
                    type="text"
                    placeholder="Your full name"
                    {...register('fullName')}
                    className={inputClass}
                  />
                  {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
                </div>

                <div>
                  <label htmlFor="tour-mobile" className={labelClass}>
                    Mobile Number *
                  </label>
                  <input
                    id="tour-mobile"
                    type="tel"
                    placeholder="+91 9XXXXXXXXX"
                    {...register('mobile')}
                    className={inputClass}
                  />
                  {errors.mobile && <p className={errorClass}>{errors.mobile.message}</p>}
                </div>

                <div>
                  <label htmlFor="tour-email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    id="tour-email"
                    type="email"
                    placeholder="you@example.com"
                    {...register('email')}
                    className={inputClass}
                  />
                  {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register('consent')}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-ocean focus:ring-ocean"
                  />
                  <span className="text-xs leading-relaxed text-ink/90">
                    I understand this sends an enquiry to Buddy Journey Travel to discuss customized
                    travel options. Final itineraries, availability and pricing are confirmed only
                    after mutual review.
                  </span>
                </label>
                {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg border border-teal-500/30 bg-teal-50 px-4 py-3 text-xs font-semibold text-teal-700"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Opening WhatsApp with your customized travel requirements. Our team will review
                    and discuss suitable options with you.
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
          ) : (
            <span className="text-xs font-medium text-muted">Step 1 of 3</span>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-ocean"
            >
              <span>Next Step</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-sunset-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-sunset-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send My Travel Requirements</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
