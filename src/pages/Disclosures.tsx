import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { setJsonLd, setPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const sections = [
  {
    title: "Website Terms of Use",
    content: <><p>By using this website, you agree to these terms. If you do not agree, please discontinue use. Website content is provided for general informational purposes and may be changed or removed without notice.</p><p>You may use this website only for lawful purposes. You may not interfere with its operation, attempt unauthorized access, submit false information, introduce harmful code, or use its content in a way that violates applicable law or another person’s rights.</p></>,
  },
  {
    title: "Insurance Information Is Not a Binder",
    content: <><p>Website content, calculators, messages, form submissions, discussions, indications, and quote requests are not insurance contracts and do not bind, issue, renew, amend, cancel, or extend coverage. Coverage is effective only when confirmed through authorized written documentation and all applicable underwriting, payment, eligibility, and carrier requirements have been satisfied.</p><p>Policy forms, limits, deductibles, exclusions, conditions, pricing, and availability vary by carrier, product, risk, and jurisdiction. The issued policy controls if website content differs from policy language. Do not cancel existing coverage until replacement coverage is confirmed in writing.</p></>,
  },
  {
    title: "Insurance Products and Carrier Decisions",
    content: <><p>Insurance products are underwritten and issued by the applicable insurance carrier. Carrier availability and agency authority vary by product and jurisdiction. A carrier may accept, modify, decline, nonrenew, or cancel a risk as permitted by the policy and applicable law.</p><p>References to insurance markets or products do not guarantee that any particular carrier, policy or price is available or appropriate. Comparisons may not include every product available in the market.</p></>,
  },
  {
    title: "Licensing and Service Area",
    content: <><p>The Perkins Agency maintains its office in Tempe, Arizona and is licensed in Arizona, Washington, Oregon, California, Colorado, Nevada, Texas, and Tennessee. Services remain subject to applicable producer licensing, carrier appointments, and product availability. Website access from a location does not mean that a product can be offered there.</p><p>Arizona licensing information may be reviewed through the <a href="https://difi.az.gov/license-search" target="_blank" rel="noopener noreferrer">Arizona Department of Insurance and Financial Institutions license search</a>. Contact the agency to confirm whether a properly licensed representative and requested product are available for your jurisdiction.</p></>,
  },
  {
    title: "Compensation",
    content: <><p>The Perkins Agency may receive commissions or other compensation from insurance carriers or other parties in connection with insurance transactions and servicing. Compensation may vary by carrier, product, premium, volume, profitability, retention, or other factors. Fees may apply where permitted by law and will be disclosed when required.</p><p>You may contact us if you have questions about compensation related to a proposed transaction.</p></>,
  },
  {
    title: "Quote and Contact Requests",
    content: <><p>When you submit a form, you request that The Perkins Agency contact you about that specific inquiry using the contact information you provide. Submission is not an application, enrollment, agreement to purchase, or consent to unrelated marketing. Message and data rates may apply if you request or agree to text communication.</p><p>You are responsible for providing accurate and complete information. Material omissions or incorrect information can affect eligibility, pricing, issuance, or coverage. We may share information with insurance carriers, underwriting platforms, service providers, and other parties reasonably necessary to respond, obtain indications, process an authorized transaction, comply with law, or protect against fraud.</p></>,
  },
  {
    title: "Health and Medicare Inquiries",
    content: <><p>The health contact form is for a general request to be contacted. Do not submit diagnoses, medications, medical records, Medicare or member identification numbers, Social Security numbers, payment information, or other sensitive health information through the website.</p><p>Submitting an inquiry does not enroll you in a health or Medicare plan and does not affect current or future eligibility or enrollment. This website is not connected with or endorsed by the United States government or the federal Medicare program. For official Medicare information, visit <a href="https://www.medicare.gov" target="_blank" rel="noopener noreferrer">Medicare.gov</a> or call 1-800-MEDICARE.</p></>,
  },
  {
    title: "Website Privacy Notice",
    content: <><p>We may collect information you choose to provide, such as your name, email address, telephone number, location, insurance interests, property or vehicle details, and message content. We may also receive limited technical information such as browser type, device information, referring page, approximate location derived from an IP address, and website activity.</p><p>We use information to respond to requests, evaluate available insurance options, service authorized transactions, operate and secure the website, prevent fraud, maintain records, understand website performance, and meet legal or regulatory obligations. We do not sell personal information for unrelated third-party advertising.</p><p>Information may be disclosed to carriers, vendors supporting forms, email, hosting, security, analytics, or website functions, professional advisers, regulators, or law enforcement when reasonably necessary or legally required. Those parties may process information under their own terms and privacy practices. We retain information only as reasonably necessary for the purposes described, recordkeeping requirements, dispute resolution, and legal obligations.</p></>,
  },
  {
    title: "Cookies, Analytics, and Third-Party Services",
    content: <><p>The website may use cookies or similar technologies for essential operation, security, preferences, analytics, and performance measurement. Browser controls may allow you to limit cookies, although some features may not function correctly.</p><p>The website uses or links to third-party services, which may include Wix, Cloudflare, Google Maps, Google Business Profile, Google Analytics when configured, EmailJS, and social or carrier websites. We do not control third-party content, availability, security, or privacy practices. Links do not constitute an endorsement or guarantee.</p></>,
  },
  {
    title: "Reviews and Testimonials",
    content: <p>Reviews displayed on this website are attributed to their stated sources and reflect individual experiences. Reviews are not guarantees of price, coverage, service outcome, or future results. Current review information should be confirmed on the linked Google Business Profile.</p>,
  },
  {
    title: "Security and Electronic Communications",
    content: <><p>We use reasonable administrative, technical, and physical measures appropriate to the information and services involved. No website, email, form, or transmission method can be guaranteed completely secure. Do not send highly sensitive information through ordinary contact forms or email.</p><p>Electronic communications may be delayed, intercepted, misdirected, or incomplete. If your request is urgent, involves a claim, cancellation, payment deadline, or required coverage change, call the agency and obtain written confirmation from an authorized representative.</p></>,
  },
  {
    title: "No Professional Advice or Guarantee",
    content: <><p>Website content is not legal, tax, medical, investment, or accounting advice. Consult an appropriately qualified professional for those matters. We do not warrant that the website will be uninterrupted, accurate in all respects, or suitable for every purpose.</p><p>To the extent permitted by applicable law, The Perkins Agency is not responsible for damages caused solely by reliance on general website content, third-party services, or an unavailable website. Nothing in these terms limits rights or obligations that cannot legally be limited.</p></>,
  },
  {
    title: "Changes and Governing Law",
    content: <><p>We may update these terms and privacy disclosures by posting a revised version on this page. Continued use after an update means the revised website terms apply to later use. Insurance transactions remain governed by their applicable policy documents and law.</p><p>These website terms are governed by applicable Arizona and federal law, without overriding consumer protections or insurance laws that apply in another jurisdiction.</p></>,
  },
];

export default function Disclosures() {
  React.useEffect(() => {
    setPageMetadata({ title: "Terms, Privacy & Insurance Disclosures | The Perkins Agency", description: "Review website terms, privacy practices, insurance quote limitations, licensing, compensation, health inquiry, and consumer disclosures for The Perkins Agency.", path: "/disclosures", noindex: true });
    setJsonLd("disclosures-page", { "@context": "https://schema.org", "@type": "WebPage", name: "Terms, Privacy and Insurance Disclosures", url: `${SITE.domain}/disclosures`, dateModified: "2026-08-23", about: { "@type": "InsuranceAgency", name: SITE.name } });
  }, []);

  return <div className="min-h-screen bg-[hsl(var(--background))] font-sans text-[hsl(var(--foreground))]">
    <Navbar />
    <main id="main-content">
      <section className="mobile-page-hero bg-[linear-gradient(135deg,#35101c,#7e1e36)] px-4 pb-16 pt-32 text-center text-white">
        <h1 className="font-display text-3xl font-bold text-white md:text-6xl">Terms, Privacy & Insurance Disclosures</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">Effective August 23, 2026</p>
      </section>
      <section className="bg-white py-10 md:py-20"><div className="container-padding mx-auto max-w-4xl">
        <div className="mb-7 rounded-2xl border border-gold/40 bg-[#fffaf0] p-5 md:mb-10 md:p-6"><p className="font-semibold leading-7 text-gray-800">Please read these terms before using the website or submitting information. A website request never creates or changes insurance coverage.</p></div>
        <div className="space-y-3 md:hidden">{sections.map((section) => <details key={section.title} className="rounded-xl border border-gray-200 bg-white px-4"><summary className="cursor-pointer py-4 font-display text-lg font-bold text-maroon">{section.title}</summary><div className="space-y-4 pb-5 text-sm leading-6 text-gray-700 [&_a]:font-semibold [&_a]:text-maroon [&_a]:underline [&_a]:underline-offset-2 [&_p]:text-gray-700">{section.content}</div></details>)}</div>
        <div className="hidden space-y-9 md:block">{sections.map((section) => <section key={section.title} className="border-b border-gray-200 pb-9 last:border-0"><h2 className="mb-4 font-display text-2xl font-bold text-maroon md:text-3xl">{section.title}</h2><div className="space-y-4 text-base leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-maroon [&_a]:underline [&_a]:underline-offset-2 [&_p]:text-gray-700">{section.content}</div></section>)}</div>
        <section className="mt-10 rounded-2xl bg-maroon p-6 text-white"><h2 className="mb-4 font-display text-2xl font-bold text-white">Questions, Privacy Requests, or Complaints</h2><div className="space-y-2 text-white/85"><p className="!text-white/85">Contact The Perkins Agency at <a className="font-bold text-white underline" href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or <a className="font-bold text-white underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p><p className="!text-white/85">Mail: {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}</p><p className="!text-white/85">Arizona insurance consumers may also contact the <a className="font-bold text-white underline" href="https://difi.az.gov/file-a-complaint" target="_blank" rel="noopener noreferrer">Arizona Department of Insurance and Financial Institutions</a>.</p></div></section>
      </div></section>
    </main>
    <Footer />
  </div>;
}
