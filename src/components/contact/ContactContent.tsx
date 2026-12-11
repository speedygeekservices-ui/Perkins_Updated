import { ArrowRight, Clock3, FileText, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { openQuoteModal } from "@/lib/quote-modal";

const contactItems = [
  { icon: Phone, label: "Call", value: SITE.phoneDisplay, href: SITE.phoneHref },
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, label: "Office", value: `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`, href: `https://maps.google.com/?q=${encodeURIComponent(`${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`)}` },
];

export function ContactContent() {
  return (
    <section id="contact-options" className="bg-[#f7f4f1] py-9 md:py-20">
      <div className="container-padding max-w-6xl">
        <div className="flex flex-col overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-[0_24px_70px_rgba(35,20,25,0.12)] md:rounded-[28px] lg:grid lg:grid-cols-[0.42fr_0.58fr]">
          <aside className="order-2 relative overflow-hidden bg-[#65172b] p-6 text-white md:p-10 lg:order-1 lg:p-12">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-black/10" />
            <div className="relative">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] !text-gold">The Perkins Agency</p>
              <h2 className="font-display text-3xl font-bold leading-tight !text-white md:text-4xl">Let’s start a conversation.</h2>
              <p className="mt-3 max-w-md text-sm leading-6 !text-white/75 md:mt-4 md:text-base">Tell us what you want to protect. Reach our Tempe team by phone or send a short inquiry for personal, business, life, or health insurance.</p>

              <div className="my-6 h-px bg-white/15 md:my-9" />
              <div className="space-y-4 md:space-y-6">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} target={label === "Office" ? "_blank" : undefined} rel={label === "Office" ? "noreferrer" : undefined} className="group flex items-start gap-4 rounded-xl transition hover:bg-white/5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-gold"><Icon className="h-5 w-5" /></span>
                    <span className="min-w-0 pt-0.5"><span className="block text-xs font-bold uppercase tracking-wider text-white/55">{label}</span><span className="mt-1 block break-words font-semibold text-white group-hover:text-gold">{value}</span></span>
                  </a>
                ))}
              </div>

              <div className="mt-7 hidden rounded-2xl border border-white/15 bg-black/10 p-5 md:block">
                <div className="flex items-center gap-2 font-bold text-white"><Clock3 className="h-4 w-4 text-gold" /> Office hours</div>
                <div className="mt-3 space-y-2 text-sm text-white/70"><p className="flex justify-between !text-white/70"><span>Mon–Thu</span><strong className="text-white">9 AM–5 PM</strong></p><p className="flex justify-between !text-white/70"><span>Friday</span><strong className="text-white">9 AM–4 PM</strong></p><p className="flex justify-between !text-white/70"><span>Weekend</span><strong className="text-white">By appointment</strong></p></div>
              </div>

              <div className="mt-7 md:mt-9">
                <p className="mb-3 text-sm font-semibold !text-white/70">Ready to explore your insurance options?</p>
                <Button onClick={openQuoteModal} className="h-12 w-full justify-between bg-gold px-5 font-bold text-maroon hover:bg-yellow-400">
                  <span className="flex items-center gap-2"><FileText className="h-4 w-4" /> Start Quote Form</span><ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </aside>

          <div className="order-1 p-6 md:p-10 lg:order-2 lg:p-12">
            <ContactForm embedded />
          </div>
        </div>
      </div>
    </section>
  );
}
