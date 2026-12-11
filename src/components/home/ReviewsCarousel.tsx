import { ExternalLink, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useGoogleReviews } from "@/hooks/use-google-reviews";
import { SITE } from "@/lib/site";
import { FEATURED_REVIEWS } from "@/lib/featured-reviews";

export function ReviewsCarousel() {
  const { data } = useGoogleReviews();
  const reviews = data?.reviews.length ? data.reviews : FEATURED_REVIEWS;
  const googleUrl = data?.googleMapsUri ?? SITE.googleBusinessProfile;
  const cards = (items: typeof reviews) => items.map((review, index) => (
    <Card key={`${review.author}-${index}`} className="flex flex-col p-5">
      <strong className="text-gray-900">{review.author}</strong>
      <p className="mb-3 text-xs text-gray-500">Google review</p>
      {"rating" in review && typeof review.rating === "number" ? <div className="mb-3 flex" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, star) => <Star key={star} className={`h-4 w-4 ${star < Math.round(review.rating as number) ? "fill-gold text-gold" : "text-gray-300"}`} />)}
      </div> : null}
      <p className="flex-1 text-sm leading-relaxed text-gray-700">{review.text}</p>
      <a href={"googleMapsUri" in review && review.googleMapsUri ? review.googleMapsUri : googleUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-maroon">View on Google <ExternalLink className="h-3 w-3" /></a>
    </Card>
  ));
  return <div className="w-full" data-review-carousel="true">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-2xl font-bold text-maroon">Customer experiences</h3>
      <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-maroon underline">{data ? `${data.rating.toFixed(1)} on Google · ${data.reviewCount} reviews` : "Read reviews on Google"}</a>
    </div>
    {!data ? <p className="mb-5 text-sm text-gray-600">Selected customer feedback. Visit Google for current reviews and ratings.</p> : null}
    <div className="grid gap-4 md:grid-cols-3">{cards(reviews.slice(0, 3))}</div>
    {reviews.length > 3 ? <details className="mt-6">
      <summary className="cursor-pointer py-3 font-semibold text-maroon">Read more customer experiences</summary>
      <div className="mt-4 grid gap-4 md:grid-cols-3">{cards(reviews.slice(3))}</div>
    </details> : null}
  </div>;
}
