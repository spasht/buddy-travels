import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Plane,
  Building2,
  Compass,
  FileCheck2,
  Ship,
  Globe2,
} from 'lucide-react';
import type { TravelServiceConfig } from '../../types';

const ICON_MAP = {
  Plane,
  Building2,
  Compass,
  FileCheck2,
  Ship,
  Globe2,
};

interface ServiceCardProps {
  service: TravelServiceConfig;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const Icon = ICON_MAP[service.iconName];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
      <Link to={service.routePath} className="relative block aspect-[16/10] overflow-hidden bg-navy">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-ocean shadow-md transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-heading text-lg font-extrabold text-navy group-hover:text-ocean transition-colors">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {service.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <Link
            to={service.routePath}
            className="inline-flex items-center gap-2 text-sm font-bold text-ocean transition-colors hover:text-sunset-600"
          >
            <span>{service.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};
