import { CoverageReviewGuide } from "@/components/CoverageReviewGuide";
import * as React from "react";
import { HeartHandshake, Landmark, ShieldCheck, Users } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "wouter";
import { CoverageLink } from "@/components/CoverageLink";
import { setJsonLd, setPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ReviewSpotlight } from "@/components/reviews/ReviewSpotlight";
import { ResponsiveDisclosure } from "@/components/ui/responsive-disclosure";

const products = [
  { title: "Term Life", icon: ShieldCheck, description: "Protection for a defined term, commonly 10, 20, or 30 years, with coverage selected around your family's obligations." },
  { title: "Whole Life", icon: HeartHandshake, description: "Permanent life insurance with guaranteed features and cash value, subject to the policy contract." },
  { title: "Universal Life (UL / IUL)", icon: Landmark, description: "Flexible permanent coverage with interest-crediting options that vary by product and carrier." },
  { title: "Variable Universal Life", icon: Landmark, description: "Permanent coverage with investment-linked subaccounts and market risk. Product and licensing availability varies." },
  { title: "Final Expense", icon: HeartHandshake, description: "Smaller face-value policies designed to help families plan for funeral and other final expenses." },
  { title: "Key Person & Buy-Sell", icon: Users, description: "Business-continuity strategies that can help fund obligations tied to owners, partners, and essential employees." },
];

export default function Life() {
  React.useEffect(() => {
    setPageMetadata({
      title: "Life Insurance in Tempe, AZ | The Perkins Agency",
      description: "Compare term, whole, universal, final expense, key person, and buy-sell life insurance with The Perkins Agency in Tempe, serving Greater Phoenix.",
      path: "/life",
    });
    setJsonLd("life-service", {
      "@context": "https://schema.org", "@type": "Service", name: "Life Insurance",
      serviceType: "Life Insurance", provider: { "@type": "InsuranceAgency", name: SITE.name, telephone: SITE.phoneIntl },
      areaServed: SITE.serviceAreas, url: `${SITE.domain}/life`,
    });
  }, []);

  return <div className="min-h-screen bg-[hsl(var(--background))] font-sans text-[hsl(var(--foreground))]">
    <Navbar />
    <main id="main-content">
      <section className="mobile-page-hero bg-[linear-gradient(135deg,#35101c,#7e1e36)] px-4 pb-20 pt-32 text-center text-white">
        <span className="mb-4 block text-sm font-extrabold uppercase tracking-[.16em] text-gold">Protection for what comes next</span>
        <h1 className="mx-auto mb-6 max-w-4xl font-display text-4xl font-bold md:text-6xl">Life Insurance in Tempe for Families and Business Owners</h1>
        <p className="mx-auto max-w-3xl text-base leading-7 text-white/85 md:text-lg md:leading-8">Who would need financial support if you were no longer here? Start with the people and responsibilities that matter to you, then explore coverage that fits those goals.</p>
        <Button asChild className="mt-8 h-12 bg-gold px-8 font-bold text-maroon hover:bg-yellow-400"><Link href="/contact?topic=life">Request a Life Insurance Review</Link></Button>
      </section>
      <section className="section-padding bg-white">
        <div className="container-padding">
          <SectionHeading title="Life Insurance Options" subtitle="Personal & Business Planning" />
          <div className="mobile-card-rail mobile-accordion-group grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map(({ title, icon: Icon, description }) => <ResponsiveDisclosure key={title} title={title}><Card className="border-t-4 border-t-maroon shadow-sm">
              <CardHeader><Icon className="mb-3 h-10 w-10 text-gold" /><h2 className="font-display text-xl font-bold text-maroon">{title}</h2></CardHeader>
              <CardContent><p className="leading-7 text-gray-600">{description}</p><CoverageLink category="life" title={title} /></CardContent>
            </Card></ResponsiveDisclosure>)}
          </div>
        </div>
      </section>
      <CoverageReviewGuide category="life" />
      <section className="container-padding py-8"><h2 className="font-display text-2xl font-bold text-maroon">Planning around a mortgage or income needs?</h2><p className="mt-3 leading-7 text-gray-600">A mortgage is one obligation to consider when choosing life coverage. Discuss the amount, duration and beneficiaries in the context of your household's broader needs.</p><Link className="mt-3 inline-flex min-h-11 items-center font-bold text-maroon underline" href="/life-insurance-tempe-az">Read our life coverage planning guide</Link></section>
      <ReviewSpotlight topic="service" start={2} title="Trusted guidance for important decisions" />
      <section className="section-padding bg-[#f8f5f1] text-center"><div className="container-padding mx-auto max-w-3xl">
        <h2 className="mb-4 font-display text-3xl font-bold text-gray-900">Start with the purpose of the coverage</h2>
        <p className="mb-7 text-base leading-7 text-gray-600 md:text-lg md:leading-8">We help you consider income replacement, debts, education, final expenses, wealth transfer, and business obligations before comparing available products. Coverage, underwriting, guarantees, and investment risk vary by policy.</p>
        <Button asChild className="h-12 bg-maroon px-8 font-bold text-white"><Link href="/contact?topic=life">Ask About Life Insurance</Link></Button>
      </div></section>
    </main>
    <Footer />
  </div>;
}
