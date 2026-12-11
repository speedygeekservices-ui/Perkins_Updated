import { ExternalLink, Star } from "lucide-react";
import { FEATURED_REVIEWS, type FeaturedReview } from "@/lib/featured-reviews";
import { SITE } from "@/lib/site";
import { useGoogleReviews } from "@/hooks/use-google-reviews";

type Topic = FeaturedReview["topics"][number];

export function ReviewSpotlight({ topic = "service", title = "Service clients remember", start = 0 }: { topic?: Topic; title?: string; start?: number }) {
  const { data } = useGoogleReviews();
  const matched = FEATURED_REVIEWS.filter((review) => review.topics.includes(topic));
  const pool = matched.length >= 2 ? matched : FEATURED_REVIEWS;
  const fallback = [pool[start % pool.length], pool[(start + 1) % pool.length]].map(review => ({ ...review, id: review.author, rating: 5, relativeTimeDescription: "Selected Google review", googleMapsUri: SITE.googleBusinessProfile }));
  const reviews = data ? data.reviews.slice(start, start + 2).length ? data.reviews.slice(start, start + 2) : data.reviews.slice(0, 2) : fallback;
  return <section className="border-y border-gray-100 bg-[#f8f5f1] py-8 md:py-10" aria-labelledby={`reviews-${topic}`}>
    <div className="container-padding">
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div><span className="text-xs font-extrabold uppercase tracking-[.14em] text-maroon">Google feedback</span><h2 id={`reviews-${topic}`} className="mt-1 font-display text-2xl font-bold text-gray-900">{title}</h2></div>
        <a href={SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-maroon">All reviews <ExternalLink className="h-3.5 w-3.5" /></a>
      </div>
      <div className="mobile-hide-after-first grid gap-4 md:grid-cols-2">
        {reviews.map((review) => <figure key={review.author} className="rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm">
          <div className="mb-2 flex" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} className={`h-3.5 w-3.5 ${i < Math.round(review.rating) ? "fill-gold text-gold" : "text-gray-300"}`} />)}</div>
          <blockquote className="line-clamp-2 text-sm leading-6 text-gray-700">“{review.text}”</blockquote>
          <figcaption className="mt-2 text-xs"><a href={review.googleMapsUri ?? SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="font-bold text-gray-900">{review.author}</a><span className="ml-2 text-gray-500">{review.relativeTimeDescription}</span></figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}
