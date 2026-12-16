import React from 'react';
import { Phone, Mail, Stamp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../../config/business';

export const TopContactBar: React.FC = () => {
  return (
    <div className="bg-navy text-slate-200 border-b border-white/10 text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={BUSINESS_CONFIG.phones.primary.href}
            className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-sunset-400"
            aria-label={`Call primary travel desk ${BUSINESS_CONFIG.phones.primary.display}`}
          >
            <Phone className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phones.primary.display}</span>
          </a>

          <a
            href={BUSINESS_CONFIG.phones.secondary.href}
            className="hidden sm:inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-sunset-400"
            aria-label={`Call secondary travel desk ${BUSINESS_CONFIG.phones.secondary.display}`}
          >
            <Phone className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phones.secondary.display}</span>
          </a>

          <a
            href={BUSINESS_CONFIG.emails.generalHref}
            className="hidden md:inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-sunset-400"
            aria-label={`Email ${BUSINESS_CONFIG.emails.general}`}
          >
            <Mail className="h-3.5 w-3.5 text-ocean-200" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.emails.general}</span>
          </a>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-400">
            {BUSINESS_CONFIG.processSlogan}
          </span>
          <Link
            to="/visa-services"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-semibold text-white transition-colors hover:bg-ocean hover:text-white"
          >
            <Stamp className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            <span>Visa Assistance</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
