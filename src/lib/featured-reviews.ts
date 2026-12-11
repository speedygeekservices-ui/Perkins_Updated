export interface FeaturedReview {
  author: string;
  text: string;
  date: string;
  topics: Array<"personal" | "commercial" | "life" | "health" | "service">;
}

export const FEATURED_REVIEWS: FeaturedReview[] = [
  { author: "Pauline D.", date: "Google review", topics: ["personal", "service"], text: "Boy talk about fast service. I spoke to Nicole this morning and within 10 minutes she had added my new truck and sent me updated ID cards. That's great service." },
  { author: "Dave G.", date: "Google review", topics: ["service"], text: "Bethan is always very attentive and fast to communicate with me whenever I need anything." },
  { author: "Frances A.", date: "Google review", topics: ["service"], text: "Quick efficient service if I call them for anything." },
  { author: "Kelly A.", date: "Google review", topics: ["service"], text: "Very professional with meeting all our insurance needs." },
  { author: "Jeff C.", date: "Google review", topics: ["service"], text: "Robert was very responsive and professional. Highly recommended for customer service based on my experience." },
  { author: "Jennifer L.", date: "Google review", topics: ["service"], text: "Mark and his family are great people! Mark is a great guy with integrity, keeps his word, and has always treated me very well." },
  { author: "Patrick P.", date: "Google review", topics: ["service"], text: "Mark went the extra mile to help me with my insurance needs. I really appreciate the honesty and integrity." },
  { author: "Family S.", date: "Google review", topics: ["service"], text: "I appreciate the exceptional customer service and prompt responses. I feel completely confident in your expertise and care." },
  { author: "David G.", date: "Google review", topics: ["personal", "service"], text: "Very happy with the service I have received from my agent. Very helpful in reviewing my coverage and making recommendations." },
  { author: "Kenny W.", date: "Google review", topics: ["commercial", "service"], text: "Locally owned, reliable, professional communication and amazing representation through all circumstances. Great team all around!" },
  { author: "Tyler", date: "Google review", topics: ["commercial", "service"], text: "Excellent customer service from the initial phone call to finding us an incredible insurance plan. Highly recommend them!" },
  { author: "Jordan E.", date: "Google review", topics: ["service"], text: "Very professional, friendly, and helpful group. They also helped inform me of all the options available." },
  { author: "Celeste Q.", date: "Google review", topics: ["service"], text: "Thank you so much for your excellent service, patience, and consideration of my insurance needs. The customer service is truly appreciated!" },
];
