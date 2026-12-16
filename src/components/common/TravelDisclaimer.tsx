import React from 'react';
import { Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../../config/business';

interface TravelDisclaimerProps {
  compact?: boolean;
  className?: string;
}

export const TravelDisclaimer: React.FC<TravelDisclaimerProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <section
      aria-label="Travel and Visa Disclaimer"
      className={`${
        compact
          ? 'rounded-xl border border-ocean/20 bg-skyblue/80 p-4 text-xs leading-relaxed text-ink'
          : 'border-t border-slate-200 bg-skyblue/60 py-8'
      } ${className}`}
    >
      <div className={compact ? 'flex items-start gap-3' : 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'}>
        <div className={compact ? 'flex items-start gap-3' : 'flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between'}>
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-ocean"
              aria-hidden="true"
            />
            <p className={compact ? 'text-xs leading-relaxed text-ink/90' : 'max-w-4xl text-xs leading-relaxed text-ink/85 sm:text-sm'}>
              <strong className="font-semibold text-navy">Important Travel &amp; Visa Notice: </strong>
              {BUSINESS_CONFIG.disclaimer}
            </p>
          </div>
          {!compact && (
            <Link
              to="/disclaimer"
              className="shrink-0 self-start text-xs font-semibold text-ocean underline-offset-4 hover:underline sm:text-sm"
            >
              Read Full Disclaimer
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
