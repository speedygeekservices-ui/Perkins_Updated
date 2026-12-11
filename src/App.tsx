import DirectoryPage from "@/pages/DirectoryPage";
import { Router as WouterRouter, Switch, Route, useLocation } from "wouter";
import { useEffect, useLayoutEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SkipToMain } from "@/components/layout/SkipToMain";
import { FloatingReviewWidget } from "@/components/home/FloatingReviewWidget";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { QuoteModal } from "@/components/contact/QuoteModal";
import { initAnalytics, trackEvent, trackPageView } from "@/lib/analytics";
import { initializeWixSession } from "@/lib/wix";
import { SubtleMotion } from "@/components/layout/SubtleMotion";

import Home from "@/pages/Home"; import Commercial from "@/pages/Commercial"; import Personal from "@/pages/Personal"; import Medical from "@/pages/Medical"; import Life from "@/pages/Life"; import Blog from "@/pages/Blog"; import BlogPost from "@/pages/BlogPost"; import Contact from "@/pages/Contact"; import Disclosures from "@/pages/Disclosures"; import NotFound from "@/pages/not-found"; import ServiceLanding from "@/pages/ServiceLanding";

function Router() {
  return (
      <Switch>
        <Route path="/insurance" component={DirectoryPage} />
        <Route path="/locations/tempe-az" component={DirectoryPage} />
        <Route path="/" component={Home} />
        <Route path="/commercial" component={Commercial} />
        <Route path="/personal" component={Personal} />
        <Route path="/medical" component={Medical} />
        <Route path="/life" component={Life} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/contact" component={Contact} />
        <Route path="/disclosures" component={Disclosures} />
        <Route path="/auto-insurance-tempe-az" component={ServiceLanding} />
        <Route path="/home-insurance-tempe-az" component={ServiceLanding} />
        <Route path="/life-insurance-tempe-az" component={ServiceLanding} />
        <Route path="/general-liability-insurance-tempe-az" component={ServiceLanding} />
        <Route path="/commercial-auto-insurance-tempe-az" component={ServiceLanding} />
        <Route component={NotFound} />
      </Switch>
  );
}

function ScrollToTop() {
  const [location] = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const resetScroll = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    resetScroll();
    const frame = window.requestAnimationFrame(resetScroll);
    initAnalytics();
    const analyticsFrame = window.requestAnimationFrame(trackPageView);
    return () => { window.cancelAnimationFrame(frame); window.cancelAnimationFrame(analyticsFrame); };
  }, [location]);

  return null;
}

function App({ ssrPath }: { ssrPath?: string }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  useEffect(() => {
    initializeWixSession().catch(() => {
      // Wix-backed features can show their own error state if the service is unavailable.
    });
  }, []);
  useEffect(() => {
    const open = () => setQuoteOpen(true);
    window.addEventListener("open-quote-modal", open);
    return () => window.removeEventListener("open-quote-modal", open);
  }, []);
  useEffect(() => {
    const trackLink = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) trackEvent("email_click", { page_path: window.location.pathname });
      else if (href.startsWith("tel:")) trackEvent("phone_click", { link_url: href });
      else if (href.includes("google.com/maps")) trackEvent("business_profile_click", { link_url: href });
      else if (href.startsWith("/contact")) trackEvent("contact_link_click", { link_url: href });
    };
    document.addEventListener("click", trackLink);
    return () => document.removeEventListener("click", trackLink);
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter ssrPath={ssrPath}>
        <SkipToMain />
        <ScrollToTop />
        <SubtleMotion />
        <Toaster />
        <Router />
        <MobileBottomNav />
        <FloatingReviewWidget />
        <QuoteModal open={quoteOpen} onOpenChange={setQuoteOpen} />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
