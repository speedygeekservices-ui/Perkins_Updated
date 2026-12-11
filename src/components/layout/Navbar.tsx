import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE } from "@/lib/site";
import { openQuoteModal } from "@/lib/quote-modal";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <>
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-maroon/95 backdrop-blur-xl shadow-md py-3 border-b border-gold/20" 
          : "bg-maroon/90 backdrop-blur-xl py-5 shadow-sm"
      )}
    >
      <div className="container-padding flex max-w-[1500px] items-center justify-between gap-5">
        {/* Logo & Branding */}
        <Link href="/" className="mobile-brand group flex shrink-0 items-center gap-3 cursor-pointer" aria-label="The Perkins Agency - Home">
          {/* Logo Container - 48px mobile, 64px desktop */}
          <img src="/perkins-agency-logo.svg" alt="" className="mobile-brand-logo h-10 w-10 flex-shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 md:h-14 md:w-14" />
          
          {/* Company Name & Tagline */}
          <div className="mobile-brand-copy flex flex-col">
            <span className="mobile-brand-name text-base font-bold font-display text-white leading-tight md:text-xl xl:text-2xl">
              The Perkins Agency
            </span>
            <span className="hidden text-xs font-medium text-gold tracking-widest uppercase sm:block">
              Arizona's Trusted Choice
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.testId}
              href={link.href}
              className={cn(
                "whitespace-nowrap border-b-2 px-2.5 py-2 text-[15px] font-semibold transition-colors duration-200 xl:px-3",
                location === link.href
                  ? "border-gold text-gold"
                  : "border-transparent text-white hover:border-white/25 hover:text-gold"
              )}
              data-testid={link.testId}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <div className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-white/90">
            <Phone className="w-4 h-4 text-gold" />
            <a href={SITE.phoneHref} className="hover:text-gold transition-colors">
              {SITE.phoneDisplay}
            </a>
          </div>
            <Button
              type="button"
              onClick={openQuoteModal}
              className="whitespace-nowrap bg-gold px-4 font-bold text-maroon shadow-lg shadow-yellow-500/20 transition-all hover:-translate-y-0.5 hover:bg-yellow-400 hover:shadow-yellow-500/40"
              data-testid="GET_QUOTE_CTA"
            >
              Get a Quote
            </Button>
        </div>

        <div className="mobile-header-actions flex items-center gap-2 xl:hidden">
          <button type="button" onClick={openQuoteModal} className="mobile-quote-button inline-flex h-10 items-center justify-center rounded-full bg-gold px-3.5 text-xs font-extrabold text-maroon shadow-md transition hover:bg-yellow-400" data-testid="MOBILE_GET_QUOTE_CTA">Get Quote</button>
          <a href={SITE.phoneHref} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-gold" aria-label={`Call ${SITE.name} at ${SITE.phoneDisplay}`}><Phone className="h-5 w-5" /></a>
          <button type="button" onClick={() => setMenuOpen(true)} className="standard-mobile-menu flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white" aria-label="Open navigation menu"><Menu className="h-5 w-5" /></button>
        </div>
      </div>
    </nav>
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent side="right" className="standard-mobile-menu-panel w-[min(88vw,23rem)] border-l border-gray-200 bg-white px-5 pt-7">
        <SheetHeader className="text-left"><SheetTitle className="font-display text-2xl text-maroon">The Perkins Agency</SheetTitle><SheetDescription>Insurance services and resources.</SheetDescription></SheetHeader>
        <nav className="mt-7 grid gap-2" aria-label="Mobile menu">{NAV_LINKS.map((link) => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={cn("rounded-xl px-4 py-3.5 text-base font-bold", location === link.href ? "bg-maroon text-white" : "bg-gray-50 text-gray-800 hover:bg-maroon/5 hover:text-maroon")}>{link.label}</Link>)}</nav>
        <div className="mt-6 grid gap-3"><button type="button" onClick={() => { setMenuOpen(false); openQuoteModal(); }} className="min-h-12 rounded-xl bg-gold px-4 font-bold text-maroon">Request a Quote</button><a href={SITE.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-maroon/15 text-sm font-bold text-maroon"><Phone className="h-4 w-4" />{SITE.phoneDisplay}</a></div>
      </SheetContent>
    </Sheet>
  </>;
}
