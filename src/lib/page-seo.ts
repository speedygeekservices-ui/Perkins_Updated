import { SITE } from "./site";

export type PageSeo = { title: string; description: string; path: string; h1: string; noindex?: boolean };

export const PAGE_SEO: Record<string, PageSeo> = {
  "/": { title: "Insurance Agency in Tempe, AZ | The Perkins Agency", description: "Compare auto, home, business, life and health insurance with The Perkins Agency in Tempe, AZ. Local guidance for families and businesses across Greater Phoenix.", path: "/", h1: "Insurance Agency in Tempe, AZ" },
  "/personal": { title: "Personal Insurance in Tempe, AZ | The Perkins Agency", description: "Explore auto, home, renters, condo, umbrella, landlord and specialty coverage with The Perkins Agency in Tempe, serving Arizona families.", path: "/personal", h1: "Personal Insurance for Arizona Families" },
  "/commercial": { title: "Commercial Insurance in Tempe, AZ | The Perkins Agency", description: "Explore general liability, commercial auto, workers compensation, property, and business owners policies with a Tempe insurance agency.", path: "/commercial", h1: "Business & Commercial Insurance in Tempe, Arizona" },
  "/medical": { title: "Health Insurance in Tempe, AZ | The Perkins Agency", description: "Explore individual and family health, group benefits, Medicare, disability, long-term care, and supplemental coverage with a Tempe agency.", path: "/medical", h1: "Health Insurance Solutions for Arizona Families & Businesses" },
  "/life": { title: "Life Insurance in Tempe, AZ | The Perkins Agency", description: "Compare term, whole, universal, final expense, and business life insurance options with a Tempe agency serving Greater Phoenix.", path: "/life", h1: "Life Insurance in Tempe for Families and Business Owners" },
  "/blog": { title: "Tempe Insurance Blog | The Perkins Agency", description: "Read practical Arizona insurance guidance for auto, home, business, life, and health coverage from The Perkins Agency in Tempe.", path: "/blog", h1: "Arizona Insurance Guidance" },
  "/contact": { title: "Contact The Perkins Agency | Tempe Insurance Quotes", description: "Contact The Perkins Agency in Tempe for personal, commercial, life, and health insurance guidance throughout Arizona.", path: "/contact", h1: "Contact The Perkins Agency" },
  "/disclosures": { title: "Terms, Privacy & Insurance Disclosures | The Perkins Agency", description: "Review website terms, privacy practices, insurance quote limitations, and consumer disclosures for The Perkins Agency.", path: "/disclosures", h1: "Terms, Privacy & Insurance Disclosures", noindex: true },
  "/auto-insurance-tempe-az": { title: "Auto Insurance in Tempe, AZ | The Perkins Agency", description: "Understand Arizona auto insurance coverage and compare options for liability, collision, comprehensive, and uninsured motorists with a Tempe agency.", path: "/auto-insurance-tempe-az", h1: "Auto Insurance in Tempe, Arizona" },
  "/home-insurance-tempe-az": { title: "Home Insurance in Tempe, AZ | The Perkins Agency", description: "Explore homeowners insurance for your dwelling, belongings, liability, and loss of use with local guidance from a Tempe insurance agency.", path: "/home-insurance-tempe-az", h1: "Homeowners Insurance in Tempe, Arizona" },
  "/life-insurance-tempe-az": { title: "Term & Permanent Life Insurance in Tempe, AZ", description: "Compare term and permanent life insurance based on your family, income, debts, and business responsibilities with a Tempe agency.", path: "/life-insurance-tempe-az", h1: "Life Insurance Options for Tempe Families" },
  "/general-liability-insurance-tempe-az": { title: "General Liability Insurance in Tempe | The Perkins Agency", description: "Learn how general liability insurance can address common third-party injury, property damage, and advertising injury claims for Arizona businesses.", path: "/general-liability-insurance-tempe-az", h1: "General Liability Insurance for Tempe Businesses" },
  "/commercial-auto-insurance-tempe-az": { title: "Commercial Auto Insurance in Tempe | The Perkins Agency", description: "Explore commercial auto insurance for business-owned vehicles, liability, physical damage, and Arizona fleet risks with a Tempe agency.", path: "/commercial-auto-insurance-tempe-az", h1: "Commercial Auto Insurance in Tempe, Arizona" },
};

PAGE_SEO["/insurance"] = { title: "Compare Insurance Options | The Perkins Agency", description: "Find auto, home, business, life and health insurance guidance and connect with The Perkins Agency in Tempe to discuss your coverage needs.", path: "/insurance", h1: "Insurance for your household and business" };
PAGE_SEO["/locations/tempe-az"] = { title: "Tempe Office & Greater Phoenix Service Area | The Perkins Agency", description: "Find The Perkins Agency at 5235 S Kyrene Rd, Suite 215, Tempe. Schedule a conversation about insurance in Tempe and surrounding Phoenix communities.", path: "/locations/tempe-az", h1: "Our Tempe office and the communities we serve" };

export const SEO_ROUTES = Object.keys(PAGE_SEO);

export function pageSchema(seo: PageSeo) {
  const url = `${SITE.domain}${seo.path === "/" ? "/" : seo.path}`;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "InsuranceAgency", "@id": `${SITE.domain}/#insuranceagency`, name: SITE.name, url: `${SITE.domain}/`, telephone: SITE.phoneIntl, email: SITE.email, logo: `${SITE.domain}/perkins-agency-logo.svg`, image: `${SITE.domain}/og-perkins-agency.png`, sameAs: [SITE.googleBusinessProfile], openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "17:00" }, { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday"], opens: "09:00", closes: "16:00" }], address: { "@type": "PostalAddress", streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, postalCode: SITE.address.postalCode, addressCountry: SITE.address.country }, areaServed: SITE.serviceAreas },
    { "@type": "WebSite", "@id": `${SITE.domain}/#website`, url: `${SITE.domain}/`, name: SITE.name, publisher: { "@id": `${SITE.domain}/#insuranceagency` } },
    ...(["/personal", "/commercial", "/medical", "/life"].includes(seo.path) || seo.path.endsWith("-insurance-tempe-az") ? [{ "@type": "Service", "@id": `${url}#service`, name: seo.h1, url, provider: { "@id": `${SITE.domain}/#insuranceagency` }, areaServed: SITE.serviceAreas }] : []),
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: seo.title, description: seo.description, isPartOf: { "@id": `${SITE.domain}/#website` } },
    { "@type": "BreadcrumbList", itemListElement: seo.path === "/" ? [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE.domain}/` }] : [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE.domain}/` }, { "@type": "ListItem", position: 2, name: seo.h1, item: url }] }
  ] };
}
