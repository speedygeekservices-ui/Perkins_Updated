import { CoverageReviewGuide } from "@/components/CoverageReviewGuide";
import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Check, Building, Hammer, ShoppingBag, Truck } from "lucide-react";
import { setPageMetadata, setJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Link } from "wouter";
import { CoverageLink } from "@/components/CoverageLink";
import { Button } from "@/components/ui/button";
import { ReviewSpotlight } from "@/components/reviews/ReviewSpotlight";
import { ResponsiveDisclosure } from "@/components/ui/responsive-disclosure";

export default function Commercial() {
  React.useEffect(() => {
    setPageMetadata({
      title: "Commercial Insurance in Tempe, AZ | The Perkins Agency",
      description: "Compare BOP, liability, property, workers' compensation, commercial auto, E&O, cyber, umbrella, and builder's risk coverage with a Tempe business insurance agency.",
      path: "/commercial",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200&auto=format&fit=crop",
    });

    setJsonLd("commercial-service", {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Commercial Insurance",
      serviceType: "Business Insurance",
      provider: {
        "@type": "InsuranceAgency",
        name: SITE.name,
        telephone: SITE.phoneIntl,
      },
      areaServed: SITE.serviceAreas,
      url: `${SITE.domain}/commercial`,
    });
  }, []);

  const industries = [
    { name: "Construction", icon: Hammer },
    { name: "Retail & Offices", icon: ShoppingBag },
    { name: "Transportation", icon: Truck },
    { name: "Property Management", icon: Building },
  ];

  const coverages = [
    {
      title: "Business Owner's Policy (BOP)",
      description: "A package that commonly combines general liability and commercial property coverage for eligible small businesses."
    },
    {
      title: "General Liability",
      description: "Fundamental protection against third-party claims of bodily injury, property damage, and advertising injury."
    },
    {
      title: "Commercial Property",
      description: "Covers your building, equipment, inventory, and furniture against fire, theft, and other perils."
    },
    {
      title: "Workers' Compensation",
      description: "Coverage for eligible employee work-related injuries and illnesses, subject to applicable state requirements."
    },
    {
      title: "Commercial Auto",
      description: "Coverage for vehicles used for business purposes, protecting against liability and physical damage."
    },
    {
      title: "Professional Liability",
      description: "Also known as E&O, protects against claims of negligence or failure to perform professional services."
    },
    {
      title: "Cyber Liability",
      description: "Protection against data breaches, cyber attacks, and the costs associated with recovery and notification."
    },
    { title: "Directors & Officers (D&O)", description: "Coverage designed for certain claims involving management decisions and executive responsibilities." },
    { title: "Commercial Umbrella / Excess", description: "Additional liability limits above qualifying underlying commercial policies." },
    { title: "Inland Marine & Builder's Risk", description: "Options for mobile equipment, tools in transit, installation exposures, and eligible structures under construction." }
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] font-sans text-[hsl(var(--foreground))]">
      <Navbar />
      
      <main id="main-content">
      {/* Hero */}
      <section className="mobile-page-hero relative overflow-hidden pt-32 pb-24 bg-gradient-to-b from-black/80 via-[hsl(var(--primary-maroon))] to-black/70">
        <div className="absolute inset-0 opacity-50 mix-blend-overlay">
          <img 
            src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=2000"
            alt="Team meeting in modern office"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-padding relative z-10 text-center">
          <span className="text-gold font-bold uppercase tracking-widest mb-4 block">For Business Owners</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Business &amp; Commercial Insurance in Tempe, Arizona
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-white/85 md:text-xl">
            Tell us what your business does, who depends on it and what has changed. We can help you review coverage for your property, vehicles, employees and liability risks.
          </p>
        </div>
      </section>

      <nav aria-label="Related business coverage" className="container-padding py-6"><p className="leading-7">Planning for your team? <Link className="font-bold text-maroon underline" href="/medical">Explore employee health benefits</Link>. For owners and essential employees, <Link className="font-bold text-maroon underline" href="/life">review key-person and buy-sell life insurance</Link>.</p></nav>
      {/* Industries */}
      <section className="section-padding bg-white/85 backdrop-blur-sm">
        <div className="container-padding">
          <SectionHeading title="Industries We Serve" subtitle="Specialized Knowledge" />
          
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {industries.map((industry) => (
              <div key={industry.name} className="group flex flex-col items-center rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-4 text-center transition-all hover:bg-white hover:shadow-lg md:p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:scale-110 md:mb-4 md:h-16 md:w-16">
                  <industry.icon className="h-6 w-6 text-maroon md:h-8 md:w-8" />
                </div>
                <h3 className="font-bold text-[hsl(var(--foreground))]">{industry.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Grid */}
      <section className="section-padding bg-[hsl(var(--muted))]">
        <div className="container-padding">
          <SectionHeading title="Business Coverage Options" subtitle="Comprehensive Protection" />
          
          <div className="mobile-card-rail mobile-accordion-group grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coverages.map((item) => (
              <ResponsiveDisclosure key={item.title} title={item.title}>
              <Card key={item.title} className="hover:shadow-md transition-shadow border-2 border-gray-400 border-t-4 border-t-maroon">
                <CardHeader>
                  <h3 className="text-xl font-bold font-display text-maroon">{item.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                  <CoverageLink category="business" title={item.title} />
                </CardContent>
              </Card>
              </ResponsiveDisclosure>
            ))}
          </div>
        </div>
      </section>

      <CoverageReviewGuide category="business" />
      {/* Why Choose Us */}
      <section className="section-padding bg-maroon text-white">
        <div className="container-padding">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Why Partner With Us?</h2>
              <p className="mb-6 text-base leading-7 text-white/80 md:mb-8 md:text-lg md:leading-relaxed">
                Running a business is hard enough without worrying about whether you're properly insured. We take the time to understand your operations, identify potential gaps, and structure a program that grows with you.
              </p>
              <ul className="space-y-4">
                {[
                  "Risk Management Consultation",
                  "Certificate of Insurance Issuance",
                  "Claims Advocacy",
                  "Carrier Negotiation"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                      <Check className="w-4 h-4 text-gold" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gold rounded-2xl transform rotate-3 z-0" />
              {/* Unsplash: Business strategy huddle */}
              <img 
                src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=2000"
                alt="Business strategy huddle" 
                className="relative z-10 rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      <ReviewSpotlight topic="commercial" title="Responsive support for businesses and professionals" />
      <section className="bg-[#f8f5f1] py-12"><div className="container-padding mx-auto max-w-4xl"><h2 className="font-display text-3xl font-bold text-gray-900">Focused guidance for common business risks</h2><p className="mt-4 leading-7 text-gray-600">Explore <a className="font-bold text-maroon underline" href="/general-liability-insurance-tempe-az">general liability insurance for Tempe businesses</a> and <a className="font-bold text-maroon underline" href="/commercial-auto-insurance-tempe-az">commercial auto insurance in Arizona</a>. We can also coordinate eligible business owners policies, commercial property, and workers compensation options around your actual operations.</p></div></section>
      <section className="section-padding bg-white text-center"><div className="container-padding mx-auto max-w-3xl">
        <h2 className="mb-4 font-display text-3xl font-bold text-gray-900">Review the whole risk, not just one policy</h2>
        <p className="mb-7 text-base leading-7 text-gray-600 md:text-lg md:leading-8">We help identify how liability, property, vehicles, employees, cyber exposures, and contracts fit together. Coverage availability and requirements vary by business, carrier, and state.</p>
        <Button asChild className="h-12 bg-maroon px-8 font-bold text-white"><Link href="/contact?topic=business">Request a Business Insurance Review</Link></Button>
      </div></section>
      </main>

      <Footer />
    </div>
  );
}
