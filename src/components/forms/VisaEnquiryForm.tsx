import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { VISA_SERVICES } from '../../config/visaServices';
import { BUSINESS_CONFIG } from '../../config/business';
import { getTodayInputDate } from '../../utils/dateFormatter';
import { visaEnquirySchema, type VisaEnquiryValues } from '../../utils/validation';
import { formatFullVisaEnquiryMessage, openWhatsAppEnquiry } from '../../utils/whatsapp';

interface VisaEnquiryFormProps {
  defaultDestination?: string;
}

export const VisaEnquiryForm: React.FC<VisaEnquiryFormProps> = ({
  defaultDestination = '',
}) => {
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const today = getTodayInputDate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VisaEnquiryValues>({
    resolver: zodResolver(visaEnquirySchema),
    defaultValues: {
      destination: defaultDestination,
      travelPurpose: 'Tourism',
      numberOfTravellers: 1,
      consent: false,
    },
  });

  const onSubmit = (values: VisaEnquiryValues) => {
    const message = formatFullVisaEnquiryMessage(values);
    setSubmittedNotice(true);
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
          VISA ASSISTANCE DESK
        </span>
        <h3 className="mt-2 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
          Let’s Get Your Visa Journey Started
        </h3>
        <p className="mt-2 text-sm text-muted">
          Share your travel details below to enquire on WhatsApp or connect with our visa email desk.
          Please do not enter passport numbers or upload identity scans here.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="visa-fullName" className={labelClass}>
              Full Name *
            </label>
            <input
              id="visa-fullName"
              type="text"
              placeholder="Enter your full name"
              {...register('fullName')}
              className={inputClass}
            />
            {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
          </div>

          <div>
            <label htmlFor="visa-mobile" className={labelClass}>
              Mobile Number *
            </label>
            <input
              id="visa-mobile"
              type="tel"
              placeholder="+91 9XXXXXXXXX"
              {...register('mobile')}
              className={inputClass}
            />
            {errors.mobile && <p className={errorClass}>{errors.mobile.message}</p>}
          </div>

          <div>
            <label htmlFor="visa-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="visa-email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="visa-destination" className={labelClass}>
              Destination Country *
            </label>
            <select
              id="visa-destination"
              {...register('destination')}
              className={inputClass}
            >
              <option value="">Select destination service...</option>
              {VISA_SERVICES.map((v) => (
                <option key={v.slug} value={v.title}>
                  {v.title} ({v.destinationName})
                </option>
              ))}
              <option value="Other Destination">Other International Destination</option>
            </select>
            {errors.destination && <p className={errorClass}>{errors.destination.message}</p>}
          </div>

          <div>
            <label htmlFor="visa-nationality" className={labelClass}>
              Passport Nationality *
            </label>
            <input
              id="visa-nationality"
              type="text"
              placeholder="e.g., Indian"
              {...register('passportNationality')}
              className={inputClass}
            />
            {errors.passportNationality && (
              <p className={errorClass}>{errors.passportNationality.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="visa-residence" className={labelClass}>
              Country of Residence *
            </label>
            <input
              id="visa-residence"
              type="text"
              placeholder="e.g., India / UAE"
              {...register('countryOfResidence')}
              className={inputClass}
            />
            {errors.countryOfResidence && (
              <p className={errorClass}>{errors.countryOfResidence.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="visa-travelDate" className={labelClass}>
              Intended Travel Date *
            </label>
            <input
              id="visa-travelDate"
              type="date"
              min={today}
              {...register('intendedTravelDate')}
              className={inputClass}
            />
            {errors.intendedTravelDate && (
              <p className={errorClass}>{errors.intendedTravelDate.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="visa-purpose" className={labelClass}>
              Travel Purpose *
            </label>
            <select
              id="visa-purpose"
              {...register('travelPurpose')}
              className={inputClass}
            >
              <option value="Tourism">Tourism</option>
              <option value="Business">Business</option>
              <option value="Family Visit">Family Visit</option>
              <option value="Other">Other</option>
            </select>
            {errors.travelPurpose && (
              <p className={errorClass}>{errors.travelPurpose.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="visa-travellers" className={labelClass}>
              Number of Travellers *
            </label>
            <input
              id="visa-travellers"
              type="number"
              min={1}
              max={50}
              {...register('numberOfTravellers')}
              className={inputClass}
            />
            {errors.numberOfTravellers && (
              <p className={errorClass}>{errors.numberOfTravellers.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="visa-notes" className={labelClass}>
            Additional Requirements
          </label>
          <textarea
            id="visa-notes"
            rows={3}
            placeholder="Share multi-country routes, preferred departure hub or general questions..."
            {...register('additionalRequirements')}
            className={inputClass}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-skyblue/50 p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register('consent')}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-ocean focus:ring-ocean"
            />
            <span className="text-xs leading-relaxed text-ink/90">
              I understand that submitting this form initiates a visa assistance enquiry with Buddy
              Journey Travel and does not constitute an official visa application. Visa eligibility
              and approval rest solely with the relevant government authority.
            </span>
          </label>
          {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
        </div>

        {submittedNotice && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-teal-500/30 bg-teal-50 px-4 py-3 text-xs font-semibold text-teal-700"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Your formatted visa enquiry has been prepared for WhatsApp. You can also reach our
              visa desk directly by email below.
            </span>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#169C48] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#12843C] disabled:opacity-60"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Get Visa Assistance on WhatsApp</span>
          </button>

          <a
            href={BUSINESS_CONFIG.emails.visaHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/20 bg-warmwhite px-5 py-3.5 text-sm font-bold text-navy transition-colors hover:border-ocean hover:text-ocean"
          >
            <Mail className="h-4 w-4 text-ocean" aria-hidden="true" />
            <span>Email Visa Desk</span>
          </a>
        </div>

        <p className="flex items-center gap-2 text-xs text-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
          <span>
            Dedicated Visa Email:{' '}
            <a
              href={BUSINESS_CONFIG.emails.visaHref}
              className="font-semibold text-ocean hover:underline"
            >
              {BUSINESS_CONFIG.emails.visa}
            </a>
          </span>
        </p>
      </form>
    </div>
  );
};
