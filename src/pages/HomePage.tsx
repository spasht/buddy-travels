import React from 'react';
import { SEO } from '../components/common/SEO';
import { TravelDisclaimer } from '../components/common/TravelDisclaimer';
import { HeroSlider } from '../components/sections/HeroSlider';
import { TravelEnquiryWidget } from '../components/sections/TravelEnquiryWidget';
import { DestinationSection } from '../components/destinations/DestinationSection';
import { VisaServicesSection } from '../components/visa/VisaServicesSection';
import { TravelServicesSection } from '../components/sections/TravelServicesSection';
import { CruiseSection } from '../components/sections/CruiseSection';
import { CustomizedTourSection } from '../components/sections/CustomizedTourSection';
import { AboutSection } from '../components/sections/AboutSection';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { HowItWorks } from '../components/sections/HowItWorks';
import { DestinationGallery } from '../components/sections/DestinationGallery';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FAQSection } from '../components/sections/FAQSection';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Buddy Journey Travel | International Holiday Packages, Visa Services, Flights & Hotels"
        description="Explore Dubai, Vietnam, Thailand, Singapore, Malaysia and cruise holiday enquiries with Buddy Journey Travel. Get visa assistance, flight tickets, hotel bookings and customized international tour packages."
        keywords={[
          'International tour packages',
          'Dubai holiday packages',
          'Vietnam tour packages',
          'Thailand holiday packages',
          'Singapore tour packages',
          'Malaysia holiday packages',
          'Singapore cruise holidays',
          'Dubai tourist visa assistance',
          'Vietnam visa assistance',
          'Thailand eVOA assistance',
          'Singapore visa assistance',
          'International visa services',
          'Customized international tours',
          'Flight ticket booking',
          'Hotel booking assistance',
          'Buddy Journey Travel',
        ]}
        path="/"
        ogImage="/images/travel/dubai-skyline.webp"
      />

      {/* 3. Cinematic International Travel Hero */}
      <HeroSlider />

      {/* 4. Interactive Travel Enquiry Widget */}
      <TravelEnquiryWidget />

      {/* 5. International Holiday Destinations */}
      <DestinationSection />

      {/* 6. Visa & Travel Authorization Services */}
      <VisaServicesSection />

      {/* 7. Core Travel Services */}
      <TravelServicesSection />

      {/* 8. Premium Cruise Travel Banner */}
      <CruiseSection />

      {/* 9. Customized Holiday Enquiry */}
      <CustomizedTourSection />

      {/* 10. About Buddy Journey Travel */}
      <AboutSection />

      {/* 11. Why Choose Us */}
      <WhyChooseUs />

      {/* 12. How It Works */}
      <HowItWorks />

      {/* 13. Destination Gallery */}
      <DestinationGallery />

      {/* 14. Customer Reviews (rendered only once genuine reviews are configured) */}
      <TestimonialsSection />

      {/* 15. Frequently Asked Questions */}
      <FAQSection />

      {/* 16. Contact Section */}
      <ContactSection />

      {/* 17. Travel Disclaimer */}
      <TravelDisclaimer />
    </>
  );
};

export default HomePage;
