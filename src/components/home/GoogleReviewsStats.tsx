import { Star } from "lucide-react";
import { useGoogleReviews } from "@/hooks/use-google-reviews";
import { SITE } from "@/lib/site";

export function GoogleReviewsStats() {
  const { data, status } = useGoogleReviews();
  if (!data || status !== "ready") return <a href={SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-center"><span className="flex" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} className="h-5 w-5 fill-gold text-gold" />)}</span><strong className="text-maroon">Read our Google reviews</strong></a>;
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <a href={data.googleMapsUri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3" aria-label={`${data.rating} stars from ${data.reviewCount} Google reviews`}>
        <span className="flex" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} className="h-6 w-6 fill-gold text-gold" />)}</span>
        <span className="flex flex-col"><strong className="text-4xl text-maroon">{data.rating.toFixed(1)}</strong><span className="text-sm text-gray-600">Based on {data.reviewCount} reviews</span></span>
      </a>
    </div>
  );
}
