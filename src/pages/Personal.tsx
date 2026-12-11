import { CoverageReviewGuide } from "@/components/CoverageReviewGuide";
import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Home as HomeIcon, Umbrella, Anchor, Check, KeyRound, Gem, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CoverageLink } from "@/components/CoverageLink";
import { Link } from "wouter";
import { setPageMetadata, setJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { openQuoteModal } from "@/lib/quote-modal";
import { ReviewSpotlight } from "@/components/reviews/ReviewSpotlight";
import { ResponsiveDisclosure } from "@/components/ui/responsive-disclosure";

export default function Personal() {
  React.useEffect(() => {
    setPageMetadata({
      title: "Personal Insurance in Tempe, AZ | The Perkins Agency",
      description: "Compare auto, homeowners, renters, condo, umbrella, landlord, specialty vehicle, valuables, flood, and earthquake insurance with a Tempe agency serving Greater Phoenix.",
      path: "/personal",
      image: `${SITE.domain}/og-perkins-agency.png`,
    });

    setJsonLd("personal-service", {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Personal Insurance",
      serviceType: "Personal Lines Insurance",
      provider: {
        "@type": "InsuranceAgency",
        name: SITE.name,
        telephone: SITE.phoneIntl,
      },
      areaServed: SITE.serviceAreas,
      url: `${SITE.domain}/personal`,
    });
  }, []);

  const coverageTypes = [
    {
      title: "Auto Insurance",
      icon: Car,
      description: "Liability, collision, comprehensive, property damage, and uninsured or underinsured motorist options.",
      highlights: ["Bodily injury", "Physical damage", "UM/UIM options"]
    },
    {
      title: "Homeowners",
      icon: HomeIcon,
      description: "Coverage for your home, belongings and personal liability, with help for eligible additional living expenses after a covered loss.",
      highlights: ["Dwelling", "Personal property", "Loss of use"]
    },
    {
      title: "Umbrella",
      icon: Umbrella,
      description: "Personal umbrella coverage that can add liability limits above eligible home and auto policies.",
      highlights: ["Asset protection", "Legal defense costs", "Underlying policy review"]
    },
    {
      title: "Specialty Vehicles",
      icon: Anchor,
      description: "Specialized coverage for boats, RVs, motorcycles, and other vehicles.",
      highlights: ["RVs & motorcycles", "Boats & watercraft", "ATVs & snowmobiles"]
    },
    { title: "Renters & Condo", icon: KeyRound, description: "Renters coverage focuses on belongings and liability. Condo coverage can also address eligible interior improvements; review it alongside your association policy.", highlights: ["Personal property", "Liability", "Interior coverage"] },
    { title: "Landlord Insurance", icon: HomeIcon, description: "Coverage options for eligible non-owner-occupied residential rental properties.", highlights: ["Rental dwelling", "Landlord liability", "Loss of rents options"] },
    { title: "Valuables & Floaters", icon: Gem, description: "Scheduled coverage options for jewelry, fine art, collectibles, and other high-value property.", highlights: ["Scheduled items", "Broader protection", "Agreed values may apply"] },
    { title: "Flood & Earthquake", icon: Waves, description: "Standalone coverage for natural hazards commonly excluded or limited by standard home policies.", highlights: ["Flood options", "Earthquake options", "Property-specific review"] },
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] font-sans text-[hsl(var(--foreground))]">
      <Navbar />
      
      <main id="main-content">
        {/* Hero Section */}
        <section className="mobile-page-hero relative overflow-hidden pt-32 pb-24 bg-gradient-to-b from-black/80 via-[hsl(var(--primary-maroon))] to-black/70">
          <div className="absolute inset-0 opacity-50 mix-blend-overlay">
            <img 
              src="https://images.unsplash.com/photo-1504274066651-8d31a536b11a?q=80&w=2073&auto=format&fit=crop"
              alt="Family"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container-padding relative z-10 text-center">
            <span className="text-gold font-bold uppercase tracking-widest mb-4 block">For You & Your Family</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Personal Insurance for Arizona Families
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-7 text-white/85 md:text-xl">
              Your home, vehicles and belongings each raise different insurance questions. Tell us what you want to protect, and we can help you compare the coverage, deductibles and cost.
            </p>
          </div>
        </section>

        {/* Coverage Types Grid */}
        <section className="section-padding bg-white/85 backdrop-blur-sm">
          <div className="container-padding">
            <SectionHeading title="Coverage for Your Home, Vehicles & Belongings" subtitle="Personal Solutions" />
            
            <div className="mobile-card-rail mobile-accordion-group grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {coverageTypes.map((coverage) => (
                <ResponsiveDisclosure key={coverage.title} title={coverage.title}>
                <Card key={coverage.title} className="hover:shadow-md transition-shadow border-2 border-gray-400 border-t-4 border-t-maroon">
                  <div className="flex items-center justify-center rounded-t-lg bg-[hsl(var(--muted))] p-4 md:p-6">
                    <coverage.icon className="h-9 w-9 text-maroon md:h-12 md:w-12" />
                  </div>
                  <CardContent className="p-5 md:p-6">
                    <h3 className="text-lg font-bold text-maroon mb-2 font-display">{coverage.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{coverage.description}</p>
                    <ul className="space-y-2">
                      {coverage.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center text-sm text-gray-700 gap-2">
                          <Check className="w-4 h-4 text-gold flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <CoverageLink category="personal" title={coverage.title} />
                  </CardContent>
                </Card>
                </ResponsiveDisclosure>
              ))}
            </div>
          </div>
        </section>

      <CoverageReviewGuide category="personal" />
        {/* Bundle & Save */}
        <section className="section-padding bg-[hsl(var(--muted))]">
          <div className="container-padding">
            <div className="flex flex-col items-center gap-7 rounded-2xl border-2 border-gray-400 bg-white p-6 shadow-lg md:flex-row md:gap-12 md:p-12">
              <div className="flex-1">
                <span className="text-gold font-bold uppercase tracking-widest mb-2 block text-sm">Home and Auto</span>
                <h2 className="mb-4 font-display text-3xl font-bold text-maroon md:mb-6 md:text-4xl">
                  Bundle Your Home & Auto
                </h2>
                <p className="mb-5 leading-relaxed text-gray-600 md:mb-8">
                  Reviewing both policies together gives you one place to ask about a new car, a move or a change in household drivers. Bring your current policies so we can see what needs updating.
                </p>
                <ul className="mb-5 space-y-3 md:mb-8">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-gray-700">One agent for all your needs</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-gray-700">A side-by-side review of both policies</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-gray-700">Dedicated customer support</span>
                  </li>
                </ul>
                <p className="mb-6 text-sm leading-6 text-gray-500">Policy terms, eligibility, and availability vary by carrier, product, state, and effective date.</p>
                  <Button onClick={openQuoteModal} className="h-12 px-8 bg-gold text-maroon hover:bg-yellow-400 font-bold shadow-md">
                    Get a Bundle Quote
                  </Button>
              </div>
              <div className="flex-1 w-full hidden md:block">
                <img 
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop" 
                  alt="Family with car at home"
                  className="rounded-xl shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Financial Protection Section */}
        <section className="section-padding bg-gray-50"><div className="container-padding"><div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8"><h2 className="font-display text-2xl font-bold text-maroon">Life Insurance</h2><p className="mt-3 max-w-3xl leading-7 text-gray-600">Planning for the people who depend on you? Explore life insurance for income replacement, family obligations and business needs on our dedicated Life page.</p><Link href="/life" className="mt-4 inline-flex min-h-11 items-center font-bold text-maroon underline">Explore life insurance options</Link></div></div></section>

        <ReviewSpotlight topic="personal" title="Personal insurance service in clients' own words" />

        {/* CTA for Family Review */}
        <section className="section-padding bg-gray-50">
          <div className="container-padding">
            <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-lg md:p-12">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-maroon mb-4">
                Not Sure Which Is Right for You?
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Review your vehicles, home, belongings and liability needs with our team.
              </p>
              <Link href="/contact?topic=personal">
                <Button className="h-12 px-8 bg-gold text-maroon hover:bg-yellow-400 font-bold text-lg">
                  Request a Family Coverage Review
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
