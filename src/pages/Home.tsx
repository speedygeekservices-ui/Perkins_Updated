import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CarriersSection } from "@/components/home/CarriersSection";
import { useGoogleReviews } from "@/hooks/use-google-reviews";
import { ReviewsCarousel } from "@/components/home/ReviewsCarousel";
import { ArrowRight, Check } from "lucide-react";
import { setPageMetadata, setJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { openQuoteModal } from "@/lib/quote-modal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ResponsiveDisclosure } from "@/components/ui/responsive-disclosure";

export default function Home() {
  const { data: reviews } = useGoogleReviews();
  const faqItems = [
    {
      question: "What types of insurance does The Perkins Agency offer?",
      answer:
        "We help clients compare personal, commercial, life, health, Medicare, disability, long-term care, and supplemental insurance options. Product availability varies by state, carrier, eligibility, and underwriting.",
    },
    {
      question: "How do I know whether a loss or situation is covered?",
      answer:
        "Coverage depends on the policy language, declarations, endorsements, exclusions, facts of the loss, and carrier claim review. Contact us to review your policy; only the insurer can make a final claim determination.",
    },
    {
      question: "What is an insurance deductible?",
      answer:
        "A deductible is generally the amount you are responsible for before eligible policy benefits apply. Deductibles can differ by coverage and loss type, so review each policy carefully.",
    },
    {
      question: "What should I bring to a coverage review?",
      answer:
        "Bring your current policy documents and a list of changes to your home, vehicles or drivers. We can walk through your limits, deductibles and renewal dates together.",
    },
    {
      question: "Which communities does your Tempe insurance agency serve?",
      answer: "Our Tempe office primarily serves clients across the Greater Phoenix area, including Phoenix, Chandler, Mesa, Gilbert, and Scottsdale. Contact us to confirm availability for your location and insurance needs.",
    },
  ];
  
  React.useEffect(() => {
    setPageMetadata({
      title: "Insurance Agency in Tempe, AZ | The Perkins Agency",
      description:
        "Tempe insurance agency helping Greater Phoenix families and businesses compare personal, commercial, life, and health coverage with local guidance.",
      path: "/",
      image: `${SITE.domain}/og-perkins-agency.png`,
      type: "website",
      themeColor: "#7e1e36",
    });

    setJsonLd("local-seo-graph", {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "InsuranceAgency",
          "@id": `${SITE.domain}/#insuranceagency`,
          name: SITE.name,
          url: `${SITE.domain}/`,
          telephone: SITE.phoneIntl,
          email: SITE.email,
          sameAs: [SITE.googleBusinessProfile],
          image:
            `${SITE.domain}/perkins-agency-logo.svg`,
          logo: `${SITE.domain}/perkins-agency-logo.svg`,
          address: {
            "@type": "PostalAddress",
            streetAddress: SITE.address.street,
            addressLocality: "Tempe",
            addressRegion: "AZ",
            postalCode: SITE.address.postalCode,
            addressCountry: SITE.address.country,
          },
          areaServed: SITE.serviceAreas,
          knowsAbout: [
            "Auto Insurance",
            "Home Insurance",
            "Business Insurance",
            "Commercial Insurance",
            "Medical Insurance",
            "Life Insurance",
            "Medicare Insurance",
            "Employee Benefits",
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${SITE.domain}/#website`,
          url: `${SITE.domain}/`,
          name: SITE.name,
          publisher: {
            "@id": `${SITE.domain}/#insuranceagency`,
          },
        },
        {
          "@type": "WebPage",
          "@id": `${SITE.domain}/#webpage`,
          url: `${SITE.domain}/`,
          name: "Insurance Agency in Tempe, AZ | The Perkins Agency",
          isPartOf: {
            "@id": `${SITE.domain}/#website`,
          },
          about: {
            "@id": `${SITE.domain}/#insuranceagency`,
          },
          description:
            "Tempe insurance agency helping Greater Phoenix families and businesses compare personal, commercial, life, and health insurance coverage.",
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${SITE.domain}/#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE.domain}/`,
            },
          ],
        },
      ],
    });

    setJsonLd("home-faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });

  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      
      
      <main id="main-content">
        <section className="mobile-page-hero relative overflow-hidden bg-[linear-gradient(90deg,rgba(16,20,31,0.72),rgba(126,30,54,0.34)),url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat py-14 md:py-16 lg:py-20">
          <div className="container-padding">
            <div className="max-w-3xl rounded-[20px] border border-white/50 bg-white/95 px-5 py-6 shadow-2xl backdrop-blur-sm sm:px-8 md:rounded-[24px] md:px-10 md:py-10">
              <div className="hero-card-heading mb-5 flex items-center justify-between gap-3 sm:gap-6">
              <span className="pt-2 text-xs font-extrabold uppercase leading-6 tracking-[0.16em] text-maroon sm:text-sm">
                Local people. Real guidance.
              </span>
              <div className="hero-award shrink-0" aria-label="Local insurance guidance in Tempe, Arizona">
                <p className="hero-award-title">Tempe, Arizona</p>
                <span className="hero-award-year">Local insurance guidance</span>
              </div>
              </div>
              <h1 className="mb-4 max-w-2xl font-display text-3xl font-bold leading-[1.12] text-gray-900 sm:text-5xl lg:text-[3.25rem]">
                Insurance for your life.<br className="hidden sm:block" /> Local guidance in Tempe.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                Your home, your family, your business—let’s protect what matters to you. Our Tempe, AZ team helps you compare auto, home, business, life, and health insurance, with clear answers and personal attention.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:flex-wrap sm:gap-3">
                <button
                  type="button"
                  onClick={openQuoteModal}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-maroon px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-maroon/90 sm:px-7 sm:text-base"
                >
                  Request a Quote
                </button>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-maroon/20 bg-white px-3 py-3 text-xs font-bold text-maroon transition hover:border-maroon hover:bg-maroon/5 sm:px-7 sm:text-base"
                >
                  Call {SITE.phoneDisplay}
                </a>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-700">Call during office hours and a real person answers. No phone trees, no call centers.</p>
              <p className="mt-4 text-sm leading-6 text-gray-600">Serving Tempe and Greater Phoenix. Send a short inquiry and our local team will follow up.</p>
              <a href={SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-maroon underline">{reviews ? `${reviews.rating.toFixed(1)} on Google · ${reviews.reviewCount} reviews` : "Read customer reviews on Google"}</a>
            </div>
          </div>
        </section>

        <section id="why-choose-us" className="scroll-mt-24 bg-white py-10 md:py-20">
          <div className="container-padding">
            <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <div>
                <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-[0.12em] text-maroon">
                  Why Choose Us
                </span>
                <h2 className="mb-4 font-display text-3xl font-bold text-gray-900 md:text-5xl">
                  One local agency, access to 50+ insurance markets
                </h2>
                <p className="mb-4 max-w-3xl text-base leading-7 text-gray-600 md:text-lg md:leading-8">
                  We help individuals, families, and businesses compare coverage across personal lines, commercial insurance, life insurance, and health benefits.
                </p>
                <p className="mb-8 hidden max-w-3xl text-lg leading-8 text-gray-600 md:block">
                  Our process is built around education, comparison, and responsive support so clients can move forward quickly with clear next steps.
                </p>

                <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-2">
                  {[
                    "Personalized Service",
                    "Coverage Comparisons",
                    "Claims Assistance",
                    "Annual Reviews",
                    "Home and Auto Reviews",
                    "Local Knowledge",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                        <Check className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mobile-card-rail mobile-accordion-group grid gap-4">
                {[
                  {
                    index: "1",
                    title: "Tempe-based local guidance",
                    body: "Responsive support for clients across Tempe and nearby Greater Phoenix communities.",
                  },
                  {
                    index: "2",
                    title: "Clear recommendations",
                    body: "Compare options confidently with practical guidance and no unnecessary complexity.",
                  },
                  {
                    index: "3",
                    title: "Fast quote support",
                    body: "Start with a short inquiry. Our team follows up to discuss your needs and eligible coverage options.",
                  },
                ].map((feature) => (<ResponsiveDisclosure key={feature.index} title={feature.title}>
                  <div key={feature.index} className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon/10 font-extrabold text-maroon">
                      {feature.index}
                    </div>
                    <div>
                      <h3 className="mb-2 text-2xl font-bold text-gray-900">{feature.title}</h3>
                      <p className="text-base leading-7 text-gray-600">{feature.body}</p>
                    </div>
                  </div>
                </ResponsiveDisclosure>))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f8f5f1] py-10 md:py-20" id="services">
          <div className="container-padding">
            <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-[0.12em] text-maroon">
              Insurance Services
            </span>
            <h2 className="mb-4 font-display text-3xl font-bold text-gray-900 md:text-5xl">
              Coverage for personal, business, life, and health needs
            </h2>
            <p className="max-w-3xl text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              Explore coverage categories, understand key decisions, and request a comparison based on your location and needs.
            </p>

            <div className="mobile-card-rail mobile-accordion-group mt-7 grid items-stretch gap-5 md:mt-9 md:grid-cols-2 xl:grid-cols-5">
              {[
                {
                  title: "Auto Insurance",
                  body: "Liability, collision, comprehensive, and other coverage options for Arizona drivers.",
                  href: "/auto-insurance-tempe-az",
                  linkLabel: "Explore Auto Insurance",
                },
                {
                  title: "Home Insurance",
                  body: "Coverage for your home, belongings, liability, and eligible additional living expenses.",
                  href: "/home-insurance-tempe-az",
                  linkLabel: "Explore Home Insurance",
                },
                {
                  title: "Business Insurance",
                  body: "Coverage options for business liability, property, vehicles, employees, and operations.",
                  href: "/commercial",
                  linkLabel: "Explore Business Insurance",
                },
                {
                  title: "Life Insurance",
                  body: "Term, permanent, final expense, and business-continuity options for families and owners.",
                  href: "/life",
                  linkLabel: "Explore Life Insurance",
                },
                {
                  title: "Health & Benefits",
                  body: "Individual, group, Medicare, disability, long-term care, and supplemental options.",
                  href: "/medical",
                  linkLabel: "Explore Health & Benefits",
                },
              ].map((service) => (<ResponsiveDisclosure key={service.title} title={service.title}>
                <article key={service.title} className="group flex h-full min-h-[230px] flex-col rounded-[18px] border border-gray-200 border-t-4 border-t-maroon bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md md:min-h-[290px] md:p-6">
                  <h3 className="mb-3 text-xl font-bold leading-7 text-gray-900 md:mb-4 md:min-h-[3.5rem] md:text-2xl">{service.title}</h3>
                  <p className="mb-6 flex-1 text-[15px] leading-7 text-gray-600">{service.body}</p>
                  <a href={service.href} className="mt-auto inline-flex items-center gap-2 border-t border-gray-100 pt-4 text-sm font-bold text-maroon hover:text-maroon/80">
                    {service.linkLabel}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </article>
              </ResponsiveDisclosure>))}
            </div>
          </div>
        </section>

        <section className="bg-[#f8f5f1] py-10 md:py-20">
          <div className="container-padding">
            <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-[0.12em] text-maroon">
              Client Reviews
            </span>
            <h2 className="mb-4 font-display text-3xl font-bold text-gray-900 md:text-5xl">
              Feedback from clients who chose The Perkins Agency
            </h2>
            <p className="mb-6 hidden max-w-3xl text-lg leading-8 text-gray-600 md:block">
              Read verified Google feedback and visit our Business Profile for the latest public reviews.
            </p>
            <ReviewsCarousel />
          </div>
        </section>

        <section className="bg-white py-10 md:py-20">
          <div className="container-padding">
            <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-[0.12em] text-maroon">
              Areas We Serve
            </span>
            <h2 className="mb-4 font-display text-3xl font-bold text-gray-900 md:text-5xl">
              Local insurance guidance across Greater Phoenix
            </h2>
            <p className="max-w-3xl text-lg leading-8 text-gray-600">
              Our Tempe office helps clients throughout the Valley compare insurance options with clear, responsive support.
            </p>

            <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:gap-3 md:overflow-visible md:px-0 md:pb-0">
              {["Tempe, AZ", "Phoenix, AZ", "Chandler, AZ", "Mesa, AZ", "Gilbert, AZ", "Scottsdale, AZ"].map((label) => (
                <a
                  key={label}
                  href="/locations/tempe-az"
                  className="inline-flex shrink-0 items-center rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-maroon shadow-sm hover:border-maroon/40 md:py-3 md:text-base"
                >
                  {label}
                </a>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-[#f8f5f1] p-5 md:p-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-maroon">Additional licensed markets</p>
              <p className="mt-2 max-w-4xl text-sm leading-6 text-gray-600 md:text-base md:leading-7">
                Arizona remains our home market and local focus. The Perkins Agency is also licensed to support eligible insurance needs in Washington, Oregon, California, Colorado, Nevada, Texas, and Tennessee, subject to carrier and product availability.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SITE.licensedStates.map((state) => (
                  <span key={state} className={state === "Arizona" ? "rounded-full bg-maroon px-3 py-1.5 text-xs font-bold text-white" : "rounded-full border border-maroon/15 bg-white px-3 py-1.5 text-xs font-bold text-maroon"}>{state}</span>
                ))}
              </div>
            </div>
          </div>
        </section>



        <section className="bg-white py-10 md:py-20">
          <div className="container-padding grid items-stretch gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-gray-200 border-t-4 border-t-maroon bg-[#f8f5f1] p-5 shadow-sm md:p-7">
              <span className="text-sm font-extrabold uppercase tracking-[.14em] text-maroon">Policy review</span>
              <h2 className="my-3 font-display text-2xl font-bold text-maroon md:text-3xl">Review your home and auto policies together</h2>
              <p className="leading-7 text-gray-600">Bring both declarations pages so we can compare your limits, deductibles and effective dates side by side.</p>
              <p className="mt-3 text-sm leading-6 text-gray-500">Options depend on the carrier, state and policies you choose.</p>
            </article>
            <article className="rounded-2xl border border-gray-200 border-t-4 border-t-maroon bg-[#f8f5f1] p-5 shadow-sm md:p-7">
              <span className="text-sm font-extrabold uppercase tracking-[.14em] text-maroon">Community involvement</span>
              <h2 className="my-3 font-display text-2xl font-bold text-maroon md:text-3xl">Supporting Apache Junction Inner Circle</h2>
              <p className="leading-7 text-gray-600">The Perkins Agency is proud to support Apache Junction Inner Circle and its nonprofit community work.</p>
            </article>
          </div>
        </section>

        <CarriersSection />

        <section className="bg-white py-10 md:py-20">
          <div className="container-padding">
            <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-[0.12em] text-maroon">
              Frequently Asked Questions
            </span>
            <h2 className="mb-5 font-display text-3xl font-bold text-gray-900 md:mb-8 md:text-5xl">
              Questions people ask before requesting a quote
            </h2>

            <Accordion type="single" collapsible className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 shadow-sm md:px-6">
              {faqItems.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`} className="last:border-0">
                  <AccordionTrigger className="py-5 text-left text-base font-bold text-gray-900 hover:no-underline md:text-xl">{item.question}</AccordionTrigger>
                  <AccordionContent className="text-base leading-7 text-gray-600">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-10 md:py-20">
          <div className="container-padding">
            <div className="rounded-[24px] bg-[linear-gradient(135deg,#7e1e36,#5d1528)] p-6 text-white shadow-xl md:p-10">
              <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-[0.12em] text-white/90">
                Get Started
              </span>
              <h2 className="mb-4 font-display text-3xl font-bold text-white md:text-5xl">
                Ready to compare insurance options with a Tempe-based agency?
              </h2>
              <p className="max-w-3xl text-lg leading-8 text-white/90">
                Tell us the coverage you need and how to reach you. Our Tempe team will follow up, discuss eligible options, and explain the next steps. You do not need policy documents to start.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openQuoteModal}
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-white/20 bg-white px-4 py-3 text-sm font-bold text-maroon transition hover:border-white sm:px-6"
                >
                  Request a Quote
                </button>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 bg-white px-6 py-3 font-bold text-maroon transition hover:border-white"
                >
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
