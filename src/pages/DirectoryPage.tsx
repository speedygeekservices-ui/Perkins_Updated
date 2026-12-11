import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/lib/site";
import { PAGE_SEO } from "@/lib/page-seo";
import { setPageMetadata } from "@/lib/seo";
import { TempeLandmarks } from "@/components/TempeLandmarks";

const products = [
  { href: "/auto-insurance-tempe-az", title: "Auto insurance", text: "Review drivers, vehicle use, liability limits and deductibles before comparing quotes." },
  { href: "/home-insurance-tempe-az", title: "Homeowners insurance", text: "Consider rebuilding costs, belongings, roof terms and how the policy addresses water damage." },
  { href: "/personal", title: "More personal insurance", text: "Explore renters, condo and umbrella coverage alongside your household insurance needs." },
  { href: "/commercial", title: "Business insurance", text: "Start with your operations, property, employees and contracts to identify relevant coverage." },
  { href: "/life", title: "Life insurance", text: "Explore term, permanent and business life insurance in the context of the people who depend on you." },
  { href: "/medical", title: "Health insurance and benefits", text: "Discuss individual, family and group benefits, Medicare and supplemental options." },
];
export default function DirectoryPage() {
  const [path] = useLocation();
  const office = path === "/locations/tempe-az";
  const seo = PAGE_SEO[path];
  useEffect(() => { setPageMetadata(seo); }, [seo]);
  return <div className="min-h-screen bg-white"><Navbar/><main id="main-content">
    <header className="mobile-page-hero bg-maroon px-4 pb-14 pt-32 text-center text-white">
      <h1 className="mx-auto max-w-4xl text-4xl font-display font-bold !text-white md:text-5xl">{seo.h1}</h1>
      <p className="mx-auto mt-6 max-w-3xl leading-8 !text-white">The Perkins Agency is an insurance agency in Tempe, Arizona. We help individuals, families and businesses compare insurance options.</p>
      <Link href="/contact" className="mt-6 inline-flex min-h-12 items-center rounded-md bg-gold px-6 font-bold text-maroon">Discuss your insurance needs</Link>
    </header>
    <div className="container-padding mx-auto max-w-5xl py-10">
      <nav aria-label="Breadcrumb" className="mb-8"><Link href="/" className="underline">Home</Link> / <span aria-current="page">{office ? "Tempe office" : "Insurance"}</span></nav>
      {office && <section className="mb-12 space-y-5 leading-8">
        <h2 className="text-3xl font-bold text-maroon">Contact our Tempe office</h2>
        <address className="not-italic">{SITE.name}<br/>{SITE.address.street}<br/>Tempe, AZ 85283<br/><a className="underline" href={SITE.phoneHref}>{SITE.phoneDisplay}</a></address>
        <p><a className="underline" href={SITE.googleBusinessProfile}>Get directions to the Tempe office</a>. Please contact us to schedule an appointment before visiting.</p>
        <h2 className="text-3xl font-bold text-maroon">Serving Greater Phoenix from Tempe</h2>
        <p>Our office serves Tempe, Chandler, Gilbert, Mesa, Phoenix and Scottsdale. These are service areas; our physical office is in Tempe. Product availability depends on the insurer, location and eligibility.</p>
        <h3 className="text-xl font-bold">Do I need to live in Tempe to request a quote?</h3>
        <p>No. Contact the Tempe team about coverage in surrounding Greater Phoenix communities or elsewhere in Arizona. Share your location and the type of insurance you need so we can discuss available options.</p>
        <h3 className="text-xl font-bold">What should I prepare for a conversation?</h3>
        <p>Have your current declarations pages and renewal date available. For auto coverage, gather vehicle and driver information. For property, note recent improvements and roof updates. For business coverage, describe your work, vehicles, employees and contract requirements. Provide sensitive information only through the agency's designated process.</p>
      </section>}
      {office && <TempeLandmarks />}
      <section><h2 className="text-3xl font-bold text-maroon">Find the right starting point</h2><div className="my-8 grid gap-6 md:grid-cols-2">{products.map(product => <article key={product.href} className="rounded-xl border p-6"><h3 className="text-xl font-bold"><Link className="text-maroon underline" href={product.href}>{product.title}</Link></h3><p className="mt-3 leading-7">{product.text}</p></article>)}</div></section>
      <section className="space-y-4 rounded-xl bg-gray-50 p-6"><h2 className="text-2xl font-bold text-maroon">How can an agency help?</h2><p className="leading-7">The Perkins Agency helps you compare available insurance options and understand differences in limits, deductibles and policy terms. Eligibility and pricing vary; requesting a quote does not bind or change coverage.</p><p><Link href="/blog" className="underline">Read our insurance guides</Link> for questions to bring to your review. {!office && <Link href="/locations/tempe-az" className="underline">Find our Tempe office and service area.</Link>}</p><p><Link href="/contact" className="underline">Contact the agency</Link> or <a href={SITE.phoneHref} className="underline">call {SITE.phoneDisplay}</a>.</p></section>
    </div>
  </main><Footer/></div>;
}
