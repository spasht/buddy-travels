import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export interface DropdownLinkItem {
  label: string;
  to: string;
  description?: string;
  icon?: React.ReactNode;
}

interface MegaMenuProps {
  isOpen: boolean;
  items: DropdownLinkItem[];
  secondaryItems?: { heading: string; items: DropdownLinkItem[] };
  primaryHeading?: string;
  footerLink?: { label: string; to: string };
  onClose: () => void;
  labelledBy: string;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  items,
  secondaryItems,
  primaryHeading,
  footerLink,
  onClose,
  labelledBy,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const hasTwoColumns = Boolean(secondaryItems && secondaryItems.items.length > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="menu"
          aria-labelledby={labelledBy}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className={`absolute left-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200/90 bg-white p-3 shadow-elevated ${
            hasTwoColumns ? 'w-[540px]' : 'w-72'
          }`}
        >
          <div className={hasTwoColumns ? 'grid grid-cols-2 gap-4' : ''}>
            <div>
              {primaryHeading && (
                <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-ocean">
                  {primaryHeading}
                </p>
              )}
              <div className="space-y-0.5 max-h-[340px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    onClick={onClose}
                    className="group flex items-start gap-2.5 rounded-lg px-3 py-2 text-left transition-colors hover:bg-skyblue/70"
                  >
                    {item.icon && <span className="mt-0.5 shrink-0">{item.icon}</span>}
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-navy transition-colors group-hover:text-ocean">
                        {item.label}
                      </div>
                      {item.description && (
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {secondaryItems && (
              <div className="border-l border-slate-100 pl-3">
                <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  {secondaryItems.heading}
                </p>
                <div className="space-y-0.5 max-h-[340px] overflow-y-auto pr-1">
                  {secondaryItems.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={onClose}
                      className="group flex items-start gap-2.5 rounded-lg px-3 py-2 text-left transition-colors hover:bg-skyblue/70"
                    >
                      {item.icon && <span className="mt-0.5 shrink-0">{item.icon}</span>}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-navy transition-colors group-hover:text-ocean">
                          {item.label}
                        </div>
                        {item.description && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {footerLink && (
            <div className="mt-2 border-t border-slate-100 pt-2">
              <Link
                to={footerLink.to}
                role="menuitem"
                onClick={onClose}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-ocean transition-colors hover:bg-skyblue"
              >
                <span>{footerLink.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
