import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Phone, Mail, X, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { BrandLogo } from '../common/BrandLogo';
import type { DropdownLinkItem } from './MegaMenu';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  holidayItems: DropdownLinkItem[];
  serviceItems: DropdownLinkItem[];
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  holidayItems,
  serviceItems,
}) => {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [openSection, setOpenSection] = useState<'holidays' | 'services' | null>(null);

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/60 backdrop-blur-sm"
          />

          <motion.nav
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-warmwhite shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <Link to="/" onClick={onClose} className="focus:outline-none">
                <BrandLogo variant="light" heightClass="h-8" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy transition-colors hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="space-y-1">
                <Link
                  to="/"
                  onClick={onClose}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                    pathname === '/' ? 'bg-skyblue text-ocean' : 'text-navy hover:bg-slate-100'
                  }`}
                >
                  Home
                </Link>

                <Link
                  to="/about"
                  onClick={onClose}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                    pathname === '/about' ? 'bg-skyblue text-ocean' : 'text-navy hover:bg-slate-100'
                  }`}
                >
                  About Us
                </Link>

                <div>
                  <button
                    type="button"
                    aria-expanded={openSection === 'holidays'}
                    onClick={() =>
                      setOpenSection(openSection === 'holidays' ? null : 'holidays')
                    }
                    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-semibold text-navy hover:bg-slate-100"
                  >
                    <span>Holiday Packages</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openSection === 'holidays' ? 'rotate-180 text-ocean' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {openSection === 'holidays' && (
                    <div className="mt-1 space-y-1 border-l-2 border-ocean/30 pl-4 ml-3">
                      {holidayItems.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-skyblue/70 hover:text-ocean"
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </Link>
                      ))}
                      <Link
                        to="/holidays"
                        onClick={onClose}
                        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-ocean"
                      >
                        <span>All Destinations</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/visa-services"
                  onClick={onClose}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                    pathname.startsWith('/visa-services')
                      ? 'bg-skyblue text-ocean'
                      : 'text-navy hover:bg-slate-100'
                  }`}
                >
                  Visa Services
                </Link>

                <Link
                  to="/cruises"
                  onClick={onClose}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                    pathname.startsWith('/cruises')
                      ? 'bg-skyblue text-ocean'
                      : 'text-navy hover:bg-slate-100'
                  }`}
                >
                  Cruises
                </Link>

                <div>
                  <button
                    type="button"
                    aria-expanded={openSection === 'services'}
                    onClick={() =>
                      setOpenSection(openSection === 'services' ? null : 'services')
                    }
                    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-semibold text-navy hover:bg-slate-100"
                  >
                    <span>Travel Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openSection === 'services' ? 'rotate-180 text-ocean' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {openSection === 'services' && (
                    <div className="mt-1 space-y-1 border-l-2 border-teal/40 pl-4 ml-3">
                      {serviceItems.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-skyblue/70 hover:text-ocean"
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/contact"
                  onClick={onClose}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                    pathname === '/contact' ? 'bg-skyblue text-ocean' : 'text-navy hover:bg-slate-100'
                  }`}
                >
                  Contact
                </Link>
              </div>

              <div className="mt-6 rounded-xl bg-navy p-4 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-100">
                  Direct Travel Desk
                </p>
                <div className="mt-3 space-y-2.5 text-sm">
                  <a
                    href={BUSINESS_CONFIG.phones.primary.href}
                    className="flex items-center gap-2 text-white hover:text-sunset-400"
                  >
                    <Phone className="h-4 w-4 text-teal-500" aria-hidden="true" />
                    <span>{BUSINESS_CONFIG.phones.primary.display}</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.phones.secondary.href}
                    className="flex items-center gap-2 text-slate-200 hover:text-sunset-400"
                  >
                    <Phone className="h-4 w-4 text-teal-500" aria-hidden="true" />
                    <span>{BUSINESS_CONFIG.phones.secondary.display}</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.emails.generalHref}
                    className="flex items-center gap-2 text-slate-200 hover:text-sunset-400"
                  >
                    <Mail className="h-4 w-4 text-ocean-200" aria-hidden="true" />
                    <span>{BUSINESS_CONFIG.emails.general}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 bg-white p-5 pb-safe">
              <Link
                to="/customized-tours"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-sunset-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-sunset-700"
              >
                <span>Plan My Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
};
