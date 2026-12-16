import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVisaServiceBySlug } from '../../config/visaServices';
import { VisaPageTemplate } from '../../components/visa/VisaPageTemplate';
import { SEO } from '../../components/common/SEO';

const VisaDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const visa = slug ? getVisaServiceBySlug(slug) : undefined;

  if (!visa) {
    return (
      <>
        <SEO
          title="Visa Service Not Found | Buddy Journey Travel"
          description="Browse all visa and travel authorization assistance destinations."
          noIndex
        />
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-navy">
            Visa Service Not Found
          </h1>
          <p className="mt-3 text-muted">
            The requested visa assistance page could not be found. Browse our complete directory of
            15 visa &amp; travel authorization services.
          </p>
          <Link
            to="/visa-services"
            className="mt-6 inline-block rounded-lg bg-ocean px-6 py-3 text-sm font-bold text-white hover:bg-ocean-700"
          >
            View All Visa Services
          </Link>
        </div>
      </>
    );
  }

  return <VisaPageTemplate visa={visa} />;
};

export default VisaDetailPage;
