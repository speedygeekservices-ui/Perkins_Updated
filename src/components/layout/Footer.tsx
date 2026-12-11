import { Link } from "wouter";
import { ChevronDown, Clock3, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { openQuoteModal } from "@/lib/quote-modal";

const coverageGroups = [
  { title: "Personal", href: "/personal", links: [{ label: "Auto", href: "/auto-insurance-tempe-az" }, { label: "Homeowners", href: "/home-insurance-tempe-az" }, { label: "Renters & Condo", href: "/personal" }, { label: "Umbrella", href: "/personal" }, { label: "Life", href: "/life-insurance-tempe-az" }] },
  { title: "Business", href: "/commercial", links: [{ label: "Business Owners", href: "/commercial" }, { label: "General Liability", href: "/general-liability-insurance-tempe-az" }, { label: "Commercial Property", href: "/commercial" }, { label: "Workers’ Compensation", href: "/commercial" }, { label: "Commercial Auto", href: "/commercial-auto-insurance-tempe-az" }] },
] as const;

const lifeHealthLinks = [
  { label: "Life Insurance", href: "/life" },
  { label: "Health & Benefits", href: "/medical" },
  { label: "Medicare Solutions", href: "/medical" },
] as const;

const utilityLinks = [
  { label: "Coverage", href: "/insurance" },
  { label: "Tempe Office", href: "/locations/tempe-az" },
  { label: "About Us", href: "/#why-choose-us" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function Footer() {
  return <footer className="bg-[#17171b] text-gray-300">
    <div className="footer-cta border-b border-white/10 bg-maroon">
      <div className="container-padding flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between md:gap-5 md:py-7">
        <div><p className="text-xs font-bold uppercase tracking-[0.2em] !text-gold">Ready to compare coverage?</p><h2 className="mt-2 font-display text-2xl text-white md:text-3xl">Start with a local conversation.</h2></div>
        <div className="footer-cta-actions grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3"><button type="button" onClick={openQuoteModal} className="min-h-12 rounded-xl bg-gold px-4 text-sm font-bold text-maroon transition hover:bg-yellow-400 sm:px-6">Request a Quote</button><a href={SITE.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-4 text-sm font-bold text-white transition hover:border-gold hover:text-gold sm:px-6"><Phone className="h-4 w-4" />{SITE.phoneDisplay}</a></div>
      </div>
    </div>

    <div className="footer-main container-padding py-8 md:py-16">
      <div className="footer-layout">
        <div className="footer-brand">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="The Perkins Agency home"><img src="/perkins-agency-logo.svg" alt="" className="h-14 w-14 object-contain" /><span className="font-display text-xl font-bold text-white">The Perkins Agency</span></Link>
          <p className="mt-5 max-w-sm text-sm leading-6 !text-gray-400">Insurance guidance for individuals, families, and businesses from our Tempe office, serving the Greater Phoenix area.</p>
          <a href={SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold hover:text-yellow-300">View our Google Business Profile <ExternalLink className="h-4 w-4" /></a>
        </div>

        <nav className="footer-coverage" aria-label="Insurance coverage sitemap">
          <h3 className="text-base font-bold text-white">Explore Coverage</h3>
          <div className="footer-mobile-sitemap">
            {[...coverageGroups, { title: "Life & Health", href: "/life", links: lifeHealthLinks }].map(group => <details key={group.title}>
              <summary><span>{group.title}</span><ChevronDown aria-hidden="true" className="h-4 w-4" /></summary>
              <ul><li><Link href={group.href}>Explore {group.title}</Link></li>{group.links.map(item => <li key={item.label}><Link href={item.href}>{item.label}</Link></li>)}</ul>
            </details>)}
          </div>
          <div className="footer-coverage-groups mt-5">
            {coverageGroups.map((group) => <div key={group.title}><Link href={group.href} className="text-sm font-bold text-gold hover:text-yellow-300">{group.title}</Link><ul className="mt-3 space-y-2.5">{group.links.map((item) => <li key={item.label}><Link href={item.href} className="text-sm text-gray-400 transition hover:text-white">{item.label}</Link></li>)}</ul></div>)}
            <div><Link href="/life" className="text-sm font-bold text-gold hover:text-yellow-300">Life & Health</Link><ul className="mt-3 space-y-2.5">{lifeHealthLinks.map((item) => <li key={item.label}><Link href={item.href} className="text-sm text-gray-400 transition hover:text-white">{item.label}</Link></li>)}</ul></div>
          </div>
        </nav>

        <div className="footer-office">
          <h3 className="text-base font-bold text-white">Tempe Office</h3>
          <address className="footer-address mt-5 space-y-4 not-italic">
            <a href={SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm leading-6 text-gray-400 transition hover:text-white"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span>{SITE.address.street}<br />{SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}</span></a>
            <a href={SITE.phoneHref} className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-white"><Phone className="h-5 w-5 shrink-0 text-gold" />{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`} className="flex items-start gap-3 break-all text-sm text-gray-400 transition hover:text-white"><Mail className="h-5 w-5 shrink-0 text-gold" />{SITE.email}</a>
          </address>
          <div className="footer-hours mt-5 flex items-start gap-3 border-t border-white/10 pt-5 text-sm leading-6 text-gray-400"><Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span>Monday–Thursday: 9 AM–5 PM<br />Friday: 9 AM–4 PM<br />Weekend: By appointment</span></div>
          <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-5 !text-gray-500">Licensed in Arizona, Washington, Oregon, California, Colorado, Nevada, Texas, and Tennessee.</p>
        </div>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="site-footer-bottom container-padding flex flex-col gap-5 pb-6 pt-6 text-xs text-gray-500 md:flex-row md:items-center md:justify-between lg:py-6">
        <p className="!text-gray-500">&copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
        <nav className="footer-legal-nav flex flex-wrap gap-x-5 gap-y-3" aria-label="Footer site navigation">{utilityLinks.map((link) => <Link key={link.label} href={link.href} className="transition hover:text-white">{link.label}</Link>)}<Link href="/disclosures" className="transition hover:text-white">Privacy</Link><Link href="/disclosures" className="transition hover:text-white">Terms</Link></nav>
      </div>
    </div>
  </footer>;
}

