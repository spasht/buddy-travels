import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDestinationBySlug } from '../../config/destinations';
import { DestinationPageTemplate } from '../../components/destinations/DestinationPageTemplate';
import { SEO } from '../../components/common/SEO';

interface DestinationDetailPageProps {
  forcedSlug?: string;
}

const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({ forcedSlug }) => {
  const { slug } = useParams<{ slug: string }>();
  const targetSlug = forcedSlug || slug || '';
  const destination = getDestinationBySlug(targetSlug);

  if (!destination) {
    return (
      <>
        <SEO
          title="Destination Not Found | Buddy Journey Travel"
          description="Explore our international holiday destinations."
          noIndex
        />
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-navy">
            Destination Not Found
          </h1>
          <p className="mt-3 text-muted">
            The destination page you requested could not be located. Browse our available
            international destinations below.
          </p>
          <Link
            to="/holidays"
            className="mt-6 inline-block rounded-lg bg-ocean px-6 py-3 text-sm font-bold text-white hover:bg-ocean-700"
          >
            Explore All Destinations
          </Link>
        </div>
      </>
    );
  }

  return <DestinationPageTemplate destination={destination} />;
};

export default DestinationDetailPage;
