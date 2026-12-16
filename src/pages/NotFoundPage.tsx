import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Stamp, Globe2 } from 'lucide-react';
import { SEO } from '../components/common/SEO';

const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Page Not Found | Buddy Journey Travel"
        description="The page you requested could not be found."
        noIndex
      />
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ocean">404 • ROUTE NOT FOUND</p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold text-navy sm:text-5xl">
          Off the Flight Path
        </h1>
        <p className="mt-4 text-base text-muted">
          The page you are looking for may have moved or does not exist. Continue exploring our
          international holidays or visa services below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-ocean"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/holidays"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-navy hover:border-ocean hover:text-ocean"
          >
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span>Explore Holidays</span>
          </Link>
          <Link
            to="/visa-services"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-navy hover:border-ocean hover:text-ocean"
          >
            <Stamp className="h-4 w-4" aria-hidden="true" />
            <span>Visa Services</span>
          </Link>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;
