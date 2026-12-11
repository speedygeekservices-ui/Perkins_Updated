import { CoverageReviewGuide } from "@/components/CoverageReviewGuide";
import { CoverageLink } from "@/components/CoverageLink";
import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Heart, Activity, Users, Baby, Accessibility, Stethoscope } from "lucide-react";
import { setPageMetadata, setJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { ReviewSpotlight } from "@/components/reviews/ReviewSpotlight";
import { Link } from "wouter";
import { ResponsiveDisclosure } from "@/components/ui/responsive-disclosure";

const plans = [
  { title: "Individual & Family Health", icon: Baby, text: "ACA Marketplace and major medical options for eligible individuals and families." },
  { title: "Group Health", icon: Users, text: "Employer plan options including PPO, HMO, and high-deductible health plan designs." },
  { title: "Medicare Solutions", icon: Stethoscope, text: "Medicare Advantage, Medicare Supplement, and Part D options; availability varies by service area." },
  { title: "Disability Insurance", icon: Accessibility, text: "Short-term and long-term income-replacement options for eligible illnesses and injuries." },
  { title: "Long-Term Care", icon: Heart, text: "Options designed to help fund eligible home health, assisted living, and nursing care needs." },
  { title: "Supplemental & Ancillary", icon: Activity, text: "Dental, vision, critical illness, accident, and hospital indemnity coverage options." },
];

export default function Medical() {
  React.useEffect(() => {
    setPageMetadata({
      title: "Health Insurance in Tempe, AZ | The Perkins Agency",
      description: "Compare individual health, group benefits, Medicare, disability, long-term care, dental, vision, and supplemental coverage with a Tempe insurance agency.",
      path: "/medical",
      image: `${SITE.domain}/og-perkins-agency.png`,
    });

    setJsonLd("medical-service", {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Health Insurance and Employee Benefits",
      serviceType: "Health Insurance and Employee Benefits",
      provider: {
        "@type": "InsuranceAgency",
        name: SITE.name,
        telephone: SITE.phoneIntl,
      },
      areaServed: SITE.serviceAreas,
      url: `${SITE.domain}/medical`,
    });
  }, []);

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] font-sans text-[hsl(var(--foreground))]">
      <Navbar />
      
      <main id="main-content">
      {/* Hero */}
      <section className="mobile-page-hero relative overflow-hidden pt-32 pb-24 bg-gradient-to-b from-black/80 via-[hsl(var(--primary-maroon))] to-black/70">
        {/* Unsplash: Doctor with patient or stethoscope */}
        <div className="absolute inset-0 opacity-55 mix-blend-overlay">
           <img 
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop"
            alt="Doctor talking with patient"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-padding relative z-10 text-center">
          <span className="text-gold font-bold uppercase tracking-widest mb-4 block">Health & Wellness</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Health Insurance Solutions for Arizona Families &amp; Businesses
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-white/85 md:text-xl">
            Compare medical, income-protection, Medicare, and supplemental benefit options with guidance on networks, costs, and eligibility.
          </p>
        </div>
      </section>

      {/* Plan Types */}
      <section className="section-padding bg-white/85 backdrop-blur-sm">
        <div className="container-padding">
          <SectionHeading title="Health Coverage Options" subtitle="Quality Care" />
          
          <div className="mobile-card-rail mobile-accordion-group grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map(({ title, icon: Icon, text }) => <ResponsiveDisclosure key={title} title={title}><Card className="hover:-translate-y-1 transition-transform duration-300 border-t-4 border-t-maroon shadow-md hover:shadow-lg"><CardHeader><Icon className="w-10 h-10 text-gold mb-3" /><CardTitle className="text-xl">{title}</CardTitle></CardHeader><CardContent><p className="text-gray-600 text-sm leading-6">{text}</p><CoverageLink category="health" title={title} /></CardContent></Card></ResponsiveDisclosure>)}
          </div>
        </div>
      </section>

      <nav aria-label="Related insurance" className="container-padding py-6"><p className="leading-7">Looking beyond employee benefits? <Link className="font-bold text-maroon underline" href="/commercial">Explore insurance for business operations</Link> or <Link className="font-bold text-maroon underline" href="/life">life insurance for families and business owners</Link>.</p></nav>
      <CoverageReviewGuide category="health" />
      {/* Info Block */}
      <section className="section-padding bg-[hsl(var(--muted))]">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-6 text-gray-900">Why Work With a Coverage Advisor for Health Insurance?</h2>
            <p className="mb-6 text-base leading-7 text-gray-600 md:mb-8 md:text-lg md:leading-relaxed">
              Bring your questions about doctors, prescriptions and costs. We can help you review available options and understand the differences before you choose. Confirm current network participation and covered medications with the plan.
            </p>
            <p className="mb-7 text-sm leading-6 text-gray-500">Plan availability, provider networks, enrollment periods, subsidies, and eligibility vary by carrier, county, state, and individual circumstances.</p>
            <Link href="/contact?topic=health">
              <Button className="h-12 bg-maroon px-8 font-bold text-white">Contact Us About Health Coverage</Button>
            </Link>
          </div>
        </div>
      </section>
      <ReviewSpotlight topic="service" start={6} title="Guidance built on responsiveness and care" />
      </main>

      <Footer />
    </div>
  );
}
