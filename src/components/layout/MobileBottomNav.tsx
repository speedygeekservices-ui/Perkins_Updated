import { useState } from "react";
import { Link, useLocation } from "wouter";
import { BriefcaseBusiness, FileText, HeartPulse, House, Menu, MessageCircle, Newspaper, Phone, Shield, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { openQuoteModal } from "@/lib/quote-modal";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const primary = [
  { href: "/", label: "Home", icon: House },
  { href: "/personal", label: "Personal", icon: UserRound },
  { href: "/commercial", label: "Business", icon: BriefcaseBusiness },
  { href: "/contact", label: "Contact", icon: MessageCircle },
] as const;

const moreLinks = [
  { href: "/life", label: "Life Insurance", description: "Term and permanent coverage", icon: Shield },
  { href: "/medical", label: "Health & Benefits", description: "Health, Medicare, and benefits", icon: HeartPulse },
  { href: "/blog", label: "Insurance Blog", description: "Local coverage guidance", icon: Newspaper },
  { href: "/disclosures", label: "Terms & Privacy", description: "Legal and privacy information", icon: FileText },
] as const;

export function MobileBottomNav() {
  const [location] = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreActive = moreLinks.some((item) => location.startsWith(item.href));
  return <>
    <nav className="mobile-app-nav border-t border-gray-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,.1)] backdrop-blur-xl" style={{ position: "fixed", insetInline: 0, bottom: 0, width: "100vw", zIndex: 2147483000 }} aria-label="Mobile navigation">
      <div className="mx-auto grid h-[68px] max-w-md grid-cols-5 px-1">
        {primary.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? location === "/" : location.startsWith(href);
          return <Link key={href} href={href} className={cn("relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-bold transition", active ? "text-maroon" : "text-gray-500 hover:text-maroon")} aria-current={active ? "page" : undefined}>
            {active && <span className="absolute top-1 h-1 w-5 rounded-full bg-gold" />}
            <Icon className={cn("h-5 w-5", active && "stroke-[2.5]")} /><span className="truncate">{label}</span>
          </Link>;
        })}
        <button type="button" onClick={() => setMoreOpen(true)} className={cn("relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-bold transition", moreActive ? "text-maroon" : "text-gray-500 hover:text-maroon")} aria-label="Open more navigation options">
          {moreActive && <span className="absolute top-1 h-1 w-5 rounded-full bg-gold" />}<Menu className="h-5 w-5" /><span>More</span>
        </button>
      </div>
    </nav>

    <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
      <SheetContent side="bottom" className="rounded-t-[28px] border-gray-200 px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-6 lg:hidden">
        <SheetHeader className="text-left"><SheetTitle className="font-display text-2xl text-maroon">Explore The Perkins Agency</SheetTitle><SheetDescription>Coverage, resources, and quick actions.</SheetDescription></SheetHeader>
        <div className="mt-5 grid grid-cols-2 gap-3">{moreLinks.map(({ href, label, description, icon: Icon }) => <Link key={href} href={href} onClick={() => setMoreOpen(false)} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"><Icon className="mb-3 h-5 w-5 text-maroon" /><strong className="block text-sm text-gray-900">{label}</strong><span className="mt-1 block text-xs leading-5 text-gray-500">{description}</span></Link>)}</div>
        <div className="mt-4 grid grid-cols-2 gap-3"><a href={SITE.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-maroon/15 bg-maroon/5 px-3 text-sm font-bold text-maroon"><Phone className="h-4 w-4" /> Call Us</a><button type="button" onClick={() => { setMoreOpen(false); openQuoteModal(); }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gold px-3 text-sm font-bold text-maroon"><UserRound className="h-4 w-4" /> Request Quote</button></div>
      </SheetContent>
    </Sheet>
  </>;
}
