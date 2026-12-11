import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ContactForm } from "./ContactForm";
import { trackEvent } from "@/lib/analytics";
export function QuoteModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [coverage, setCoverage] = useState("");
  useEffect(() => { if (open) { const path = window.location.pathname; setCoverage(path.includes("commercial") || path.includes("general-liability") ? "Business" : path.includes("life") ? "Life" : path.includes("medical") ? "Health & Benefits" : path.includes("auto-insurance") ? "Auto" : path.includes("home-insurance") ? "Home" : ""); trackEvent("quote_form_opened"); } }, [open]);
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="max-h-[92dvh] w-[min(94vw,640px)] max-w-[640px] overflow-y-auto p-5 pt-10 md:p-8 md:pt-10"><DialogTitle className="sr-only">Request insurance options</DialogTitle><DialogDescription className="sr-only">A short inquiry for our Tempe insurance team.</DialogDescription><ContactForm embedded initialCoverage={coverage} /></DialogContent></Dialog>;
}
