import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { VisaServiceConfig } from '../../types';
import { CountryFlag } from '../common/CountryFlag';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface VisaCardProps {
  visa: VisaServiceConfig;
}

export const VisaCard: React.FC<VisaCardProps> = ({ visa }) => {
  const whatsappUrl = buildWhatsAppUrl(
    [
      'Hello Buddy Journey Travel,',
      '',
      `I would like to enquire about ${visa.title} (${visa.serviceCategory}).`,
      'Please share applicable requirements and the assistance process.',
      '',
      'Thank you.',
    ].join('\n')
  );

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-ocean/40 hover:shadow-soft">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <CountryFlag
              code={visa.flagCode}
              label={`${visa.destinationName} flag`}
              className="h-6 w-8"
            />
            <div>
              <h3 className="font-heading text-base font-bold text-navy group-hover:text-ocean transition-colors sm:text-lg">
                {visa.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="mt-3">
          <span className="inline-block rounded-md bg-skyblue px-2.5 py-1 text-[11px] font-bold tracking-wide text-ocean-700">
            {visa.serviceCategory}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {visa.shortDescription}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
        <Link
          to={visa.routePath}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-warmwhite px-3.5 py-2 text-xs font-bold text-navy transition-colors hover:border-ocean hover:bg-skyblue hover:text-ocean"
        >
          <span>Learn More</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-ocean px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-ocean-700"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Get Visa Assistance</span>
        </a>
      </div>
    </article>
  );
};
