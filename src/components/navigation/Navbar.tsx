import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  Plane,
  Building2,
  Compass,
  Stamp,
  ArrowRight,
} from 'lucide-react';
import { DOMESTIC_DESTINATIONS, INTERNATIONAL_DESTINATIONS } from '../../config/destinations';
import { BrandLogo } from '../common/BrandLogo';
import { CountryFlag } from '../common/CountryFlag';
import { MegaMenu, type DropdownLinkItem } from './MegaMenu';
import { MobileNavigation } from './MobileNavigation';

interface NavbarProps {
  transparentOnTop?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ transparentOnTop = false }) => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'holidays' | 'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDropdown(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const internationalDropdownItems: DropdownLinkItem[] = INTERNATIONAL_DESTINATIONS.filter(
    (d) => !d.isCruise
  ).map((dest) => ({
    label: dest.name,
    to: dest.routePath,
    description: dest.countryName,
    icon: <CountryFlag code={dest.flagCode} className="w-6 h-4" />,
  }));

  const domesticDropdownItems: DropdownLinkItem[] = DOMESTIC_DESTINATIONS.map((dest) => ({
    label: dest.name,
    to: dest.routePath,
    description: 'Domestic India',
    icon: <CountryFlag code={dest.flagCode} className="w-6 h-4" />,
  }));

  const holidayDropdownItems: DropdownLinkItem[] = [
    ...internationalDropdownItems,
    ...domesticDropdownItems,
  ];

  const serviceDropdownItems: DropdownLinkItem[] = [
    {
      label: 'Air Tickets',
      to: '/flights',
      description: 'International & domestic flight enquiries',
      icon: <Plane className="h-4 w-4 text-ocean" aria-hidden="true" />,
    },
    {
      label: 'Hotel Booking',
      to: '/hotels',
      description: 'Resorts & city stay options',
      icon: <Building2 className="h-4 w-4 text-teal-600" aria-hidden="true" />,
    },
    {
      label: 'Customized Tours',
      to: '/customized-tours',
      description: 'Tailor-made travel itineraries',
      icon: <Compass className="h-4 w-4 text-sunset-600" aria-hidden="true" />,
    },
    {
      label: 'Visa Assistance',
      to: '/visa-services',
      description: '15 international visa & entry services',
      icon: <Stamp className="h-4 w-4 text-navy" aria-hidden="true" />,
    },
  ];

  const isTransparent = transparentOnTop && !scrolled;

  const linkClass = (isActive: boolean) =>
    `relative px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
      isTransparent
        ? isActive
          ? 'text-gold-400'
          : 'text-white/95 hover:text-gold-400'
        : isActive
        ? 'text-ocean'
        : 'text-ink hover:text-ocean'
    }`;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isTransparent
          ? 'bg-navy/45 backdrop-blur-md border-b border-white/10'
          : 'bg-warmwhite/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Buddy Journey Travel Home"
          className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean"
        >
          <BrandLogo
            variant={isTransparent ? 'dark' : 'light'}
            heightClass="h-9 sm:h-10 lg:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          <Link to="/" className={linkClass(pathname === '/')}>
            Home
          </Link>

          <Link to="/about" className={linkClass(pathname === '/about')}>
            About Us
          </Link>

          {/* Holiday Packages Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('holidays')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              id="nav-holidays-btn"
              type="button"
              aria-expanded={activeDropdown === 'holidays'}
              aria-haspopup="menu"
              onClick={() =>
                setActiveDropdown(activeDropdown === 'holidays' ? null : 'holidays')
              }
              className={`inline-flex items-center gap-1 ${linkClass(
                pathname.startsWith('/holidays')
              )}`}
            >
              <span>Holiday Packages</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  activeDropdown === 'holidays' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <MegaMenu
              isOpen={activeDropdown === 'holidays'}
              primaryHeading="International"
              items={internationalDropdownItems}
              secondaryItems={{
                heading: 'Domestic (India)',
                items: domesticDropdownItems,
              }}
              footerLink={{ label: 'Explore All Holidays', to: '/holidays' }}
              onClose={() => setActiveDropdown(null)}
              labelledBy="nav-holidays-btn"
            />
          </div>

          <Link
            to="/visa-services"
            className={linkClass(pathname.startsWith('/visa-services'))}
          >
            Visa Services
          </Link>

          <Link
            to="/cruises"
            className={linkClass(pathname.startsWith('/cruises'))}
          >
            Cruises
          </Link>

          {/* Travel Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              id="nav-services-btn"
              type="button"
              aria-expanded={activeDropdown === 'services'}
              aria-haspopup="menu"
              onClick={() =>
                setActiveDropdown(activeDropdown === 'services' ? null : 'services')
              }
              className={`inline-flex items-center gap-1 ${linkClass(
                ['/flights', '/hotels', '/customized-tours'].includes(pathname)
              )}`}
            >
              <span>Travel Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  activeDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <MegaMenu
              isOpen={activeDropdown === 'services'}
              items={serviceDropdownItems}
              onClose={() => setActiveDropdown(null)}
              labelledBy="nav-services-btn"
            />
          </div>

          <Link to="/contact" className={linkClass(pathname === '/contact')}>
            Contact
          </Link>
        </nav>

        {/* Right CTA & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link
            to="/customized-tours"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-sunset-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-sunset-700 hover:shadow-md active:scale-[0.99]"
          >
            <span>Plan My Trip</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden transition-colors ${
              isTransparent
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200 bg-white text-navy hover:bg-slate-100'
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={closeMobile}
        holidayItems={holidayDropdownItems}
        serviceItems={serviceDropdownItems}
      />
    </header>
  );
};
