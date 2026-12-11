import * as React from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-posts";
import { setJsonLd, setPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { openQuoteModal } from "@/lib/quote-modal";
import NotFound from "@/pages/not-found";

export default function BlogPostPage() {
  const [, params] = useRoute("/blog/:slug");
  const post = getBlogPost(params?.slug ?? "");

  React.useEffect(() => {
    if (!post) return;
    const url = `${SITE.domain}/blog/${post.slug}`;
    setPageMetadata({ title: `${post.title} | The Perkins Agency`, description: post.description, path: `/blog/${post.slug}`, type: "article" });
    setJsonLd("article", {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.published,
      dateModified: post.updated,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE.name, url: SITE.domain },
      publisher: { "@type": "InsuranceAgency", name: SITE.name, url: SITE.domain, telephone: SITE.phoneIntl },
      about: post.category,
    });
    setJsonLd("breadcrumbs", {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.domain}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    });
  }, [post]);

  if (!post) return <NotFound />;
  const publishedLabel = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(`${post.published}T12:00:00`));

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main id="main-content">
        <header className="mobile-page-hero border-b-4 border-gold bg-gradient-to-b from-[#35131c] via-[hsl(var(--primary-maroon))] to-[#2a2527] pb-16 pt-32 text-white">
          <div className="container-padding mx-auto max-w-4xl">
            <Link href="/blog" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-white"><ArrowLeft className="h-4 w-4" /> Insurance blog</Link>
            <p className="mb-4 font-bold uppercase tracking-[0.18em] text-gold">{post.category}</p>
            <h1 className="max-w-5xl font-display text-3xl font-bold leading-[1.08] !text-white md:text-5xl lg:text-6xl">{post.title}</h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-white/85 md:mt-6 md:text-lg md:leading-relaxed">{post.description}</p>
            <p className="mt-6 text-sm text-white/70">Published {publishedLabel} · {post.readTime} · By The Perkins Agency</p>
          </div>
        </header>

        <article className="container-padding mx-auto max-w-4xl py-9 md:py-20">
          <div className="space-y-4 text-base leading-7 text-gray-700 md:space-y-5 md:text-lg md:leading-8">
            {post.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-9 md:mt-12">
              <h2 className="mb-4 font-display text-2xl font-bold text-maroon md:mb-5 md:text-3xl">{section.heading}</h2>
              <div className="space-y-4 text-base leading-7 text-gray-700 md:text-lg md:leading-8">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets ? <ul className="list-disc space-y-3 pl-6">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul> : null}
              </div>
            </section>
          ))}

          <aside className="mt-14 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-6 text-gray-700">
            <strong className="block text-gray-900">Important note</strong>
            This article provides general educational information, not legal, tax, or individualized insurance advice. Coverage depends on the policy, endorsements, exclusions, limits, facts of a loss, and applicable law. Consult a licensed professional about your situation.
          </aside>

          <section className="mt-12 border-t border-gray-200 pt-8">
            <h2 className="mb-4 font-display text-2xl font-bold text-maroon">Authoritative resources</h2>
            <ul className="space-y-3">
              {post.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-maroon hover:underline">{source.label}<ExternalLink className="h-4 w-4" /></a></li>)}
            </ul>
          </section>

          <section className="mt-12 border-t border-gray-200 pt-8">
            <h2 className="mb-5 font-display text-2xl font-bold text-maroon">Continue reading</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {BLOG_POSTS.filter((item) => item.slug !== post.slug).map((item) => <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-xl border border-gray-200 p-5 transition hover:border-maroon/30 hover:shadow-md"><span className="text-xs font-bold uppercase tracking-wider text-maroon">{item.category}</span><strong className="mt-2 block text-gray-900">{item.title}</strong></Link>)}
            </div>
          </section>

          <section className="mt-10 rounded-2xl border border-maroon/20 bg-maroon p-6 text-white shadow-lg md:mt-14 md:p-10">
            <h2 className="font-display text-3xl font-bold !text-white">Ready to review your coverage?</h2>
            <p className="mt-3 max-w-2xl text-white/85">Talk with The Perkins Agency about coverage options for your Arizona household or business.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={openQuoteModal} className="bg-gold font-bold text-maroon hover:bg-gold/90">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Button>
              <Link href={post.relatedHref}><Button variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-maroon">{post.relatedLabel}</Button></Link>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
