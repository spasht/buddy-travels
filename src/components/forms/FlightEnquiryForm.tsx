import React, { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { getTodayInputDate } from '../../utils/dateFormatter';
import { flightEnquirySchema, type FlightEnquiryValues } from '../../utils/validation';
import { formatFlightEnquiryMessage, openWhatsAppEnquiry } from '../../utils/whatsapp';

export const FlightEnquiryForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const today = getTodayInputDate();

  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<FlightEnquiryValues>({
    resolver: zodResolver(flightEnquirySchema),
    defaultValues: {
      tripType: 'Round Trip',
      departureCity: '',
      arrivalCity: '',
      departureDate: '',
      returnDate: '',
      multiCitySegments: [{ from: '', to: '', date: '' }],
      adults: 1,
      children: 0,
      infants: 0,
      cabinClass: 'Economy',
      fullName: '',
      mobile: '',
      email: '',
      additionalRequirements: '',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'multiCitySegments',
  });

  const tripType = watch('tripType');
  const departureDate = watch('departureDate');

  const onSubmit = (values: FlightEnquiryValues) => {
    let segmentsText = `Route: ${values.departureCity} -> ${values.arrivalCity}`;
    if (values.tripType === 'Multi-City' && values.multiCitySegments?.length) {
      const extraSegments = values.multiCitySegments
        .map((seg, i) => `Segment ${i + 2}: ${seg.from} -> ${seg.to} (${seg.date})`)
        .join('\n');
      segmentsText = `Segment 1: ${values.departureCity} -> ${values.arrivalCity} (${values.departureDate})\n${extraSegments}`;
    }

    const message = formatFlightEnquiryMessage({
      tripType: values.tripType,
      segmentsText,
      departureDate: values.departureDate,
      returnDate: values.tripType === 'Round Trip' ? values.returnDate : undefined,
      adults: values.adults,
      children: values.children,
      infants: values.infants,
      cabinClass: values.cabinClass,
      fullName: values.fullName,
      mobile: values.mobile,
      email: values.email,
      additionalRequirements: values.additionalRequirements,
    });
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
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-ocean">
          AIR TICKET ENQUIRY DESK
        </span>
        <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
          Find Your Next Flight
        </h2>
        <p className="mt-2 text-sm text-muted">
          Submit your route, travel dates and passenger counts to receive flight options directly
          from our team.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Trip Type Selector */}
        <div>
          <span className={labelClass}>Trip Type</span>
          <div className="mt-2 inline-flex flex-wrap gap-2 rounded-xl bg-skyblue/60 p-1.5">
            {(['One Way', 'Round Trip', 'Multi-City'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setValue('tripType', type, { shouldValidate: true })}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  tripType === type
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-ink hover:bg-white/80'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Segment */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="flt-from" className={labelClass}>
              Departure City *
            </label>
            <input
              id="flt-from"
              type="text"
              placeholder="e.g., Delhi (DEL)"
              {...register('departureCity')}
              className={inputClass}
            />
            {errors.departureCity && <p className={errorClass}>{errors.departureCity.message}</p>}
          </div>

          <div>
            <label htmlFor="flt-to" className={labelClass}>
              Arrival City *
            </label>
            <input
              id="flt-to"
              type="text"
              placeholder="e.g., Dubai (DXB)"
              {...register('arrivalCity')}
              className={inputClass}
            />
            {errors.arrivalCity && <p className={errorClass}>{errors.arrivalCity.message}</p>}
          </div>

          <div>
            <label htmlFor="flt-depDate" className={labelClass}>
              Departure Date *
            </label>
            <input
              id="flt-depDate"
              type="date"
              min={today}
              {...register('departureDate')}
              className={inputClass}
            />
            {errors.departureDate && <p className={errorClass}>{errors.departureDate.message}</p>}
          </div>

          {tripType === 'Round Trip' && (
            <div>
              <label htmlFor="flt-retDate" className={labelClass}>
                Return Date *
              </label>
              <input
                id="flt-retDate"
                type="date"
                min={departureDate || today}
                {...register('returnDate')}
                className={inputClass}
              />
              {errors.returnDate && <p className={errorClass}>{errors.returnDate.message}</p>}
            </div>
          )}
        </div>

        {/* Multi-City Additional Segments */}
        {tripType === 'Multi-City' && (
          <div className="space-y-4 rounded-xl border border-ocean/20 bg-skyblue/45 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading text-sm font-bold text-navy">
                Additional Flight Segments
              </h3>
              <button
                type="button"
                onClick={() => append({ from: '', to: '', date: '' })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-ocean px-3 py-1.5 text-xs font-bold text-white hover:bg-ocean-700"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Segment</span>
              </button>
            </div>

            {fields.map((field, idx) => (
              <div
                key={field.id}
                className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-3.5 sm:grid-cols-4 sm:items-end"
              >
                <div>
                  <label htmlFor={`seg-from-${idx}`} className={labelClass}>
                    Segment {idx + 2} From *
                  </label>
                  <input
                    id={`seg-from-${idx}`}
                    type="text"
                    placeholder="City"
                    {...register(`multiCitySegments.${idx}.from`)}
                    className={inputClass}
                  />
                  {errors.multiCitySegments?.[idx]?.from && (
                    <p className={errorClass}>{errors.multiCitySegments[idx]?.from?.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor={`seg-to-${idx}`} className={labelClass}>
                    To *
                  </label>
                  <input
                    id={`seg-to-${idx}`}
                    type="text"
                    placeholder="City"
                    {...register(`multiCitySegments.${idx}.to`)}
                    className={inputClass}
                  />
                  {errors.multiCitySegments?.[idx]?.to && (
                    <p className={errorClass}>{errors.multiCitySegments[idx]?.to?.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor={`seg-date-${idx}`} className={labelClass}>
                    Date *
                  </label>
                  <input
                    id={`seg-date-${idx}`}
                    type="date"
                    min={departureDate || today}
                    {...register(`multiCitySegments.${idx}.date`)}
                    className={inputClass}
                  />
                  {errors.multiCitySegments?.[idx]?.date && (
                    <p className={errorClass}>{errors.multiCitySegments[idx]?.date?.message}</p>
                  )}
                </div>

                <div>
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(idx)}
                      aria-label={`Remove segment ${idx + 2}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Passengers & Cabin */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="flt-adults" className={labelClass}>
              Adults (12+ yrs) *
            </label>
            <input
              id="flt-adults"
              type="number"
              min={1}
              max={20}
              {...register('adults')}
              className={inputClass}
            />
            {errors.adults && <p className={errorClass}>{errors.adults.message}</p>}
          </div>

          <div>
            <label htmlFor="flt-children" className={labelClass}>
              Children (2–11 yrs)
            </label>
            <input
              id="flt-children"
              type="number"
              min={0}
              max={20}
              {...register('children')}
              className={inputClass}
            />
            {errors.children && <p className={errorClass}>{errors.children.message}</p>}
          </div>

          <div>
            <label htmlFor="flt-infants" className={labelClass}>
              Infants (&lt; 2 yrs)
            </label>
            <input
              id="flt-infants"
              type="number"
              min={0}
              max={10}
              {...register('infants')}
              className={inputClass}
            />
            {errors.infants && <p className={errorClass}>{errors.infants.message}</p>}
          </div>

          <div>
            <label htmlFor="flt-cabin" className={labelClass}>
              Preferred Cabin Class *
            </label>
            <select id="flt-cabin" {...register('cabinClass')} className={inputClass}>
              <option value="Economy">Economy</option>
              <option value="Premium Economy">Premium Economy</option>
              <option value="Business">Business</option>
              <option value="First Class">First Class</option>
            </select>
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 border-t border-slate-100 pt-5">
          <div>
            <label htmlFor="flt-fullName" className={labelClass}>
              Full Name *
            </label>
            <input
              id="flt-fullName"
              type="text"
              placeholder="Your full name"
              {...register('fullName')}
              className={inputClass}
            />
            {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
          </div>

          <div>
            <label htmlFor="flt-mobile" className={labelClass}>
              Mobile Number *
            </label>
            <input
              id="flt-mobile"
              type="tel"
              placeholder="+91 9XXXXXXXXX"
              {...register('mobile')}
              className={inputClass}
            />
            {errors.mobile && <p className={errorClass}>{errors.mobile.message}</p>}
          </div>

          <div>
            <label htmlFor="flt-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="flt-email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="flt-notes" className={labelClass}>
            Additional Requirements
          </label>
          <textarea
            id="flt-notes"
            rows={3}
            placeholder="Preferred departure time window, baggage needs, stopover notes..."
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
              Flight enquiry generated for WhatsApp. Availability and fares are subject to airline
              confirmation at the time of booking.
            </span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-sunset-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-sunset-700"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire for Flight Tickets</span>
        </button>
      </form>
    </div>
  );
};
