import { ArrowRight, FileText, MessageSquareText, Phone, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";
import { openQuoteModal } from "@/lib/quote-modal";

export function ContactHero() {
  return (
    <section className="mobile-page-hero relative overflow-hidden border-b-4 border-gold bg-[#4b1020] pb-14 pt-[9.5rem] md:pb-16 md:pt-[10.5rem]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#260b13] via-[#65172b] to-[#35131c]" />
      <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/5" />
      <div className="absolute -bottom-48 right-1/3 h-96 w-96 rounded-full bg-white/[0.025]" />

      <div className="container-padding relative z-10 grid max-w-6xl items-center gap-8 md:grid-cols-[1.08fr_0.92fr] md:gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold lg:text-sm"><ShieldCheck className="h-4 w-4" /> Local insurance guidance</div>
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-[1.08] !text-white sm:text-5xl lg:text-6xl">Let's make your next step simple.</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed !text-white/80 lg:text-lg">Have a coverage question or want to compare insurance options? Send a short inquiry, call our Tempe team, or arrange an office visit.</p>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3">
            <button onClick={openQuoteModal} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-3 text-sm font-bold text-maroon shadow-lg transition hover:-translate-y-0.5 hover:bg-yellow-400 sm:px-6 sm:text-base">Start a Quote <ArrowRight className="h-4 w-4" /></button>
            <a href="#contact-options" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white hover:text-maroon sm:px-6 sm:text-base"><MessageSquareText className="h-4 w-4" /> Message</a>
          </div>
          <p className="mt-4 text-sm leading-6 !text-white/90">Call during office hours and a real person answers. No phone trees, no call centers.</p>
        </div>

        <aside className="hidden rounded-2xl border border-white/15 bg-[#260b13]/70 p-5 text-white shadow-2xl backdrop-blur-md md:block lg:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] !text-gold">Prefer to speak with us?</p>
          <h2 className="mt-2 font-display text-2xl font-bold !text-white lg:text-3xl">Talk with a local agent.</h2>
          <p className="mt-3 text-sm !text-white/70 lg:text-base">Call during office hours for personal help with coverage questions and quote requests.</p>
          <a href={SITE.phoneHref} className="mt-5 flex items-center gap-3 rounded-xl border border-white/15 bg-black/15 p-3 transition hover:border-gold/60 hover:bg-black/25 lg:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold text-maroon"><Phone className="h-5 w-5" /></span>
            <span><span className="block text-[11px] uppercase tracking-wider text-white/55">Call The Perkins Agency</span><strong className="mt-0.5 block text-lg text-white lg:text-xl">{SITE.phoneDisplay}</strong></span>
          </a>
          <div className="mt-4 flex items-center gap-2 text-xs text-white/60 lg:text-sm"><FileText className="h-4 w-4 shrink-0 text-gold" /> Send an insurance inquiry anytime</div>
        </aside>
      </div>

    </section>
  );
}
