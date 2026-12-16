import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Anchor } from 'lucide-react';
import type { DestinationConfig } from '../../types';
import { CountryFlag } from '../common/CountryFlag';
import { buildWhatsAppUrl, formatDestinationWhatsAppMessage } from '../../utils/whatsapp';

interface DestinationCardProps {
  destination: DestinationConfig;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const whatsappHref = buildWhatsAppUrl(
    formatDestinationWhatsAppMessage(destination.name)
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
      <Link
        to={destination.routePath}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-navy"
      >
        <img
          src={destination.cardImage}
          alt={destination.cardAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent"
        />

        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-navy shadow-sm">
          {destination.isCruise ? (
            <Anchor className="h-3.5 w-3.5 text-ocean" aria-hidden="true" />
          ) : (
            <CountryFlag code={destination.flagCode} className="w-5 h-3.5" />
          )}
          <span>{destination.countryName}</span>
        </div>

        <div className="absolute bottom-3.5 left-4 right-4">
          <h3 className="font-heading text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            {destination.name}
          </h3>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted">
          {destination.cardDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
          <Link
            to={destination.routePath}
            className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-navy px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-ocean sm:text-[13px]"
          >
            <span>
              {destination.isCruise
                ? 'Explore Cruises'
                : destination.name.length > 13
                ? 'Explore Destination'
                : `Explore ${destination.name}`}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire on WhatsApp about ${destination.name}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-teal-600/30 bg-teal-50 px-3.5 py-2.5 text-xs font-bold text-teal-700 transition-colors hover:bg-teal-600 hover:text-white sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
};
