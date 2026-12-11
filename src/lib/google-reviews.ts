export interface GoogleReview {
  id: string;
  author: string;
  authorUri?: string;
  profilePhotoUrl?: string;
  rating: number;
  text: string;
  relativeTimeDescription: string;
  googleMapsUri?: string;
}

export interface GoogleReviewData {
  businessName: string;
  rating: number;
  reviewCount: number;
  googleMapsUri: string;
  reviews: GoogleReview[];
}

export async function getGoogleReviews(): Promise<GoogleReviewData> {
  const response = await fetch("/api/google-reviews", { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`Google reviews request failed (${response.status}).`);
  const data = await response.json() as GoogleReviewData;
  if (!Number.isFinite(data.rating) || data.rating < 0 || data.rating > 5 || !Number.isInteger(data.reviewCount) || data.reviewCount < 0 || !Array.isArray(data.reviews)) {
    throw new Error("Invalid Google reviews response.");
  }
  return data;
}