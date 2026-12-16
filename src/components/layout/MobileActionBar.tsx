import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Stamp, Compass } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';

export const MobileActionBar: React.FC = () => {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-8px_24px_rgba(7,28,53,0.08)] md:hidden pb-safe"
      role="navigation"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-3 divide-x divide-slate-200">
        <a
          href={BUSINESS_CONFIG.phones.primary.href}
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-semibold text-navy transition-colors active:bg-skyblue"
        >
          <Phone className="h-4 w-4 text-ocean" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <Link
          to="/visa-services"
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-semibold text-navy transition-colors active:bg-skyblue"
        >
          <Stamp className="h-4 w-4 text-teal-600" aria-hidden="true" />
          <span>Visa Assistance</span>
        </Link>

        <Link
          to="/customized-tours"
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 bg-sunset-600 px-2 py-2 text-[11px] font-bold text-white transition-colors active:bg-sunset-700"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Plan My Trip</span>
        </Link>
      </div>
    </div>
  );
};
