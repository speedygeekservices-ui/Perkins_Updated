import { ExternalLink, Star } from "lucide-react";
import { useGoogleReviews } from "@/hooks/use-google-reviews";
import { SITE } from "@/lib/site";

export function FloatingReviewWidget() {
  const { data } = useGoogleReviews();
  const rating = data?.rating ?? 5;
  const count = data?.reviewCount;
  const profileUrl = data?.googleMapsUri ?? SITE.googleBusinessProfile;

  return <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="mobile-review-widget fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-3 z-40 inline-flex items-center gap-3 rounded-xl border border-[#dadce0] bg-white px-3.5 py-3 shadow-[0_6px_22px_rgba(60,64,67,.24)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_26px_rgba(60,64,67,.3)] focus:outline-none focus:ring-2 focus:ring-[#4285f4] lg:bottom-3" aria-label={data ? `${rating.toFixed(1)} out of 5 stars from ${count ? `${count} Google reviews` : "Read Google reviews"}` : "Read customer reviews on Google"}>
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(from_-45deg,#4285f4_0_25%,#34a853_0_50%,#fbbc05_0_75%,#ea4335_0)] text-base font-extrabold text-white" aria-hidden="true">G</span>
    <span><strong className="flex items-center gap-2 text-sm leading-none text-[#202124]"><span>{rating.toFixed(1)}</span><span className="flex" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} className={`h-3.5 w-3.5 ${index < Math.round(rating) ? "fill-[#fbbc04] text-[#fbbc04]" : "text-gray-300"}`} />)}</span></strong><span className="mt-1.5 block text-xs leading-none text-[#5f6368]">{count ? `${count} Google reviews` : "Read Google reviews"}</span></span>
    <ExternalLink className="h-3.5 w-3.5 text-[#5f6368]" aria-hidden="true" />
  </a>;
}

