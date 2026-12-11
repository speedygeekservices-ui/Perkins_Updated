import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { setJsonLd, setPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ReviewSpotlight } from "@/components/reviews/ReviewSpotlight";
import { ResponsiveDisclosure } from "@/components/ui/responsive-disclosure";

const faqItems = [
  {
    question: "Do you provide insurance support across Arizona cities beyond Tempe?",
    answer:
      "Yes. We support clients in Tempe, Mesa, Scottsdale, Chandler, Gilbert, Phoenix, and communities across Arizona.",
  },
  {
    question: "What coverage types can I compare through The Perkins Agency?",
    answer:
      "We help compare auto, home, business, and medical insurance options so you can choose coverage that fits your goals and budget.",
  },
  {
    question: "How quickly can I request an insurance quote in Arizona?",
    answer:
      "Most quote requests can be started the same day. Contact our team and we will walk you through the information needed for accurate options.",
  },
  {
    question: "Can one agency help with both personal and business insurance?",
    answer:
      "Yes. Many Arizona clients combine personal and business coverage reviews in one place to simplify service and policy management.",
  },
];

export default function Blog() {
  React.useEffect(() => {
    setPageMetadata({
      title: "Tempe Insurance Blog | Local Coverage Guidance",
      description:
        "Read local insurance guidance for Tempe and Greater Phoenix covering auto, home, business, life, health, deductibles, and policy renewals.",
      path: "/blog",
    });

    setJsonLd("blog-page", {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `${SITE.name} Blog`,
      url: `${SITE.domain}/blog`,
      about: ["Auto Insurance", "Home Insurance", "Business Insurance", "Medical Insurance"],
      publisher: {
        "@type": "InsuranceAgency",
        name: SITE.name,
        telephone: SITE.phoneIntl,
      },
    });

    setJsonLd("blog-faq", {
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
    <div className="min-h-screen bg-[hsl(var(--background))] font-sans text-[hsl(var(--foreground))]">
      <Navbar />

      <main id="main-content">
        <section className="mobile-page-hero relative overflow-hidden pt-32 pb-20 bg-gradient-to-b from-black/80 via-[hsl(var(--primary-maroon))] to-black/70">
          <div className="container-padding relative z-10 text-center">
            <span className="text-gold font-bold uppercase tracking-widest mb-4 block">Insurance Insights</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Tempe Insurance Blog
            </h1>
            <p className="mx-auto max-w-3xl text-base leading-7 text-white/85 md:text-xl">
              Practical local guidance for insurance decisions in Tempe and across the Greater Phoenix area.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-padding">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-maroon mb-8">Latest Articles</h2>
            <div className="mobile-card-rail mobile-accordion-group grid grid-cols-1 gap-6 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <ResponsiveDisclosure key={post.slug} title={post.title}>
                <article key={post.slug} className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md md:p-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-maroon">{post.category} · {post.readTime}</p>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{post.title}</h3>
                  <p className="flex-1 text-gray-600 leading-relaxed">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 font-bold text-maroon hover:underline">Read article <ArrowRight className="h-4 w-4" /></Link>
                </article>
                </ResponsiveDisclosure>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-[hsl(var(--muted))]">
          <div className="container-padding max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-maroon mb-8">Arizona Insurance FAQ</h2>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <details key={item.question} className="rounded-lg border border-gray-200 bg-white p-5">
                  <summary className="cursor-pointer font-semibold text-gray-900">{item.question}</summary>
                  <p className="mt-3 text-gray-700 leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ReviewSpotlight topic="service" start={4} title="Real experiences behind our insurance guidance" />
      </main>

      <Footer />
    </div>
  );
}
