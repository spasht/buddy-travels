import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import type { BreadcrumbItem } from './SEO';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  variant = 'dark',
}) => {
  const isDark = variant === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm ${
          isDark ? 'text-slate-200/90' : 'text-muted'
        }`}
      >
        <li className="inline-flex items-center">
          <Link
            to="/"
            className={`inline-flex items-center gap-1 transition-colors ${
              isDark ? 'hover:text-white' : 'hover:text-ocean'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              {isLast ? (
                <span
                  aria-current="page"
                  className={isDark ? 'font-semibold text-white' : 'font-semibold text-navy'}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`transition-colors ${
                    isDark ? 'hover:text-white' : 'hover:text-ocean'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
