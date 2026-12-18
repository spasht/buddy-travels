import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, ArrowUpRight, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { HOLIDAY_DESTINATIONS } from '../../config/destinations';
import { ACTIVE_SOCIAL_LINKS, INSTAGRAM_LINK } from '../../config/socialLinks';
import { BrandLogo } from '../common/BrandLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-300 pb-24 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3">
            <Link to="/" aria-label="Buddy Journey Travel Home" className="inline-block">
              <BrandLogo variant="dark" heightClass="h-11" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {BUSINESS_CONFIG.description}
            </p>
            <div className="mt-4 space-y-1.5">
              <p className="font-editorial text-base font-bold text-gold-400">
                “{BUSINESS_CONFIG.tagline}”
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
                {BUSINESS_CONFIG.processSlogan}
              </p>
            </div>

            {ACTIVE_SOCIAL_LINKS.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {ACTIVE_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-sunset-400 hover:bg-sunset-600"
                  >
                    {social.platform === 'Instagram' && (
                      <Instagram className="h-3.5 w-3.5 text-gold-400 transition-colors group-hover:text-white" aria-hidden="true" />
                    )}
                    <span>{social.handle || social.platform}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/holidays" className="transition-colors hover:text-white">
                  Holiday Packages
                </Link>
              </li>
              <li>
                <Link to="/visa-services" className="transition-colors hover:text-white">
                  Visa Services
                </Link>
              </li>
              <li>
                <Link to="/cruises" className="transition-colors hover:text-white">
                  Cruises
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Destinations */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
              Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {HOLIDAY_DESTINATIONS.slice(0, 5).map((dest) => (
                <li key={dest.slug}>
                  <Link to={dest.routePath} className="transition-colors hover:text-white">
                    {dest.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/holidays#international" className="transition-colors hover:text-white">
                  Almaty, Baku &amp; Caucasus
                </Link>
              </li>
              <li>
                <Link to="/holidays#domestic" className="transition-colors hover:text-white">
                  Domestic India Holidays
                </Link>
              </li>
              <li>
                <Link to="/cruises/genting-cruise-singapore" className="transition-colors hover:text-white">
                  Cruise Holidays
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Travel Services */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
              Travel Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/flights" className="transition-colors hover:text-white">
                  Air Ticket Booking
                </Link>
              </li>
              <li>
                <Link to="/hotels" className="transition-colors hover:text-white">
                  Hotel Booking
                </Link>
              </li>
              <li>
                <Link to="/customized-tours" className="transition-colors hover:text-white">
                  Customized Tours
                </Link>
              </li>
              <li>
                <Link to="/visa-services" className="transition-colors hover:text-white">
                  Visa Assistance
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_CONFIG.phones.primary.href}
                  className="flex items-start gap-2 text-white transition-colors hover:text-sunset-400"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phones.primary.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.phones.secondary.href}
                  className="flex items-start gap-2 transition-colors hover:text-sunset-400"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phones.secondary.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.emails.generalHref}
                  className="flex items-center gap-2 text-[13px] transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-ocean-200" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.emails.general}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.emails.visaHref}
                  className="flex items-center gap-2 text-[13px] transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.emails.visa}</span>
                </a>
              </li>
              {INSTAGRAM_LINK && (
                <li>
                  <a
                    href={INSTAGRAM_LINK.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={INSTAGRAM_LINK.label}
                    className="flex items-center gap-2 text-[13px] text-white transition-colors hover:text-sunset-400"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-sunset-400" aria-hidden="true" />
                    <span>{INSTAGRAM_LINK.handle}</span>
                  </a>
                </li>
              )}
              {BUSINESS_CONFIG.address && (
                <li className="text-xs text-slate-400">{BUSINESS_CONFIG.address}</li>
              )}
            </ul>
          </div>
        </div>

        {/* Our Group Showcase */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                Our Group
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Together Towards More — Holiday, Visa &amp; Travel Divisions
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              {BUSINESS_CONFIG.groupBrands.map((brand) => (
                <Link
                  key={brand.name}
                  to={brand.to}
                  aria-label={brand.name}
                  className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <img
                    src={brand.logoSrc}
                    alt={brand.name}
                    loading="lazy"
                    className="h-9 w-auto object-contain sm:h-10"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            © {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms and Conditions
            </Link>
            <Link to="/disclaimer" className="transition-colors hover:text-white">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
