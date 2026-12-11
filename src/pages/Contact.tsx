import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactContent } from "@/components/contact/ContactContent";
import { ContactMap } from "@/components/contact/ContactMap";
import { setJsonLd, setPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ReviewSpotlight } from "@/components/reviews/ReviewSpotlight";

export default function Contact() {
  React.useEffect(() => {
    setPageMetadata({
      title: "Contact The Perkins Agency | Insurance Quotes in Tempe, AZ",
      description: "Contact The Perkins Agency in Tempe for personal, commercial, life, and health insurance guidance across Tempe and the Greater Phoenix area.",
      path: "/contact",
    });

    setJsonLd("contact-page", {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: `Contact ${SITE.name}`,
      url: `${SITE.domain}/contact`,
      about: {
        "@type": "InsuranceAgency",
        name: SITE.name,
        telephone: SITE.phoneIntl,
        email: SITE.email,
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <main id="main-content">
        <ContactHero />
        <ContactContent />
        <ReviewSpotlight topic="service" start={0} title="What clients say about working with our team" />
        <ContactMap />
      </main>
      <Footer />
    </div>
  );
}
