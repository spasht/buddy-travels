import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { getTodayInputDate } from '../../utils/dateFormatter';
import { cruiseEnquirySchema, type CruiseEnquiryValues } from '../../utils/validation';
import { formatCruiseEnquiryMessage, openWhatsAppEnquiry } from '../../utils/whatsapp';

export const CruiseEnquiryForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const today = getTodayInputDate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CruiseEnquiryValues>({
    resolver: zodResolver(cruiseEnquirySchema),
    defaultValues: {
      cruiseDestination: 'Genting Cruise Singapore',
      preferredDate: '',
      guests: 2,
      departurePort: 'Singapore',
      travelGroupType: 'Family',
      fullName: '',
      mobile: '',
      email: '',
      notes: '',
    },
  });

  const onSubmit = (values: CruiseEnquiryValues) => {
    const message = formatCruiseEnquiryMessage(values);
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
          CRUISE HOLIDAY ENQUIRY
        </span>
        <h3 className="mt-2 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
          Plan My Cruise Holiday
        </h3>
        <p className="mt-2 text-sm text-muted">
          Share your preferred dates and group details to verify current cruise operators, ship
          availability and sailing options from Singapore.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="crs-dest" className={labelClass}>
              Cruise Offering *
            </label>
            <select id="crs-dest" {...register('cruiseDestination')} className={inputClass}>
              <option value="Genting Cruise Singapore">Genting Cruise Singapore</option>
              <option value="Singapore Cruise Holiday Enquiry">
                Singapore Cruise Holiday Enquiry
              </option>
              <option value="Cruise + Singapore City & Visa Planning">
                Cruise + Singapore Stay &amp; Visa
              </option>
            </select>
            {errors.cruiseDestination && (
              <p className={errorClass}>{errors.cruiseDestination.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="crs-date" className={labelClass}>
              Preferred Travel Date *
            </label>
            <input
              id="crs-date"
              type="date"
              min={today}
              {...register('preferredDate')}
              className={inputClass}
            />
            {errors.preferredDate && <p className={errorClass}>{errors.preferredDate.message}</p>}
          </div>

          <div>
            <label htmlFor="crs-guests" className={labelClass}>
              Number of Guests *
            </label>
            <input
              id="crs-guests"
              type="number"
              min={1}
              max={40}
              {...register('guests')}
              className={inputClass}
            />
            {errors.guests && <p className={errorClass}>{errors.guests.message}</p>}
          </div>

          <div>
            <label htmlFor="crs-port" className={labelClass}>
              Departure Port
            </label>
            <input
              id="crs-port"
              type="text"
              {...register('departurePort')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="crs-group" className={labelClass}>
              Traveller Group
            </label>
            <select id="crs-group" {...register('travelGroupType')} className={inputClass}>
              <option value="Family">Family</option>
              <option value="Couple">Couple</option>
              <option value="Friends / Group">Friends / Group</option>
              <option value="Multi-Generation Family">Multi-Generation Family</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 border-t border-slate-100 pt-5">
          <div>
            <label htmlFor="crs-name" className={labelClass}>
              Full Name *
            </label>
            <input
              id="crs-name"
              type="text"
              placeholder="Your full name"
              {...register('fullName')}
              className={inputClass}
            />
            {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
          </div>

          <div>
            <label htmlFor="crs-mobile" className={labelClass}>
              Mobile Number *
            </label>
            <input
              id="crs-mobile"
              type="tel"
              placeholder="+91 9XXXXXXXXX"
              {...register('mobile')}
              className={inputClass}
            />
            {errors.mobile && <p className={errorClass}>{errors.mobile.message}</p>}
          </div>

          <div>
            <label htmlFor="crs-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="crs-email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="crs-notes" className={labelClass}>
            Additional Preferences
          </label>
          <textarea
            id="crs-notes"
            rows={3}
            placeholder="Let us know if you also need flights to Singapore, pre-cruise hotel stays or Singapore visa guidance..."
            {...register('notes')}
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
              Cruise enquiry opened for WhatsApp. Current operators, ship names and sailings are
              verified directly by our team.
            </span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-navy px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-ocean"
        >
          <MessageCircle className="h-4 w-4 text-teal-400" aria-hidden="true" />
          <span>Enquire About Cruises</span>
        </button>
      </form>
    </div>
  );
};
