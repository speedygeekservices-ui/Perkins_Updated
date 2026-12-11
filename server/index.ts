import { ApiKeyStrategy, createClient } from "@wix/sdk";
import { submissions as wixFormSubmissions } from "@wix/forms";

interface WorkerEnv {
  ASSETS?: { fetch(request: Request): Promise<Response> };
  GOOGLE_MAPS_API_KEY?: string;
  EMAILJS_SERVICE_ID?: string;
  EMAILJS_QUOTE_TEMPLATE_ID?: string;
  EMAILJS_CONTACT_TEMPLATE_ID?: string;
  EMAILJS_PUBLIC_KEY?: string;
  EMAILJS_PRIVATE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  GOOGLE_BUSINESS_CLIENT_ID?: string;
  GOOGLE_BUSINESS_CLIENT_SECRET?: string;
  GOOGLE_BUSINESS_REFRESH_TOKEN?: string;
  GOOGLE_BUSINESS_ACCOUNT_ID?: string;
  GOOGLE_BUSINESS_LOCATION_ID?: string;
  WIX_API_KEY?: string;
  WIX_SITE_ID?: string;
}

const GOOGLE_PLACE_QUERY = "The Perkins Agency, 5235 S Kyrene Rd Suite 215, Tempe, AZ 85283";
const FIELD_MASK = "places.id,places.displayName,places.rating,places.userRatingCount,places.reviews,places.googleMapsUri";
const CACHE_SECONDS = 60 * 60;
const WIX_FORM_IDS = {
  contact: "a5fe0f87-11c8-4b86-9982-5899e1b4fe5a",
  quote: "4413b814-5f59-4a3a-b1b9-b55591204483",
} as const;

function choice(value: unknown, values: Record<string, string>, fallback = "Other") {
  return values[clean(value).toLowerCase()] ?? fallback;
}

export function wixSubmission(kind: "contact" | "quote", body: Record<string, unknown>) {
  const fullName = clean(body.name ?? `${clean(body.firstName)} ${clean(body.lastName)}`, 120);
  const parts = fullName.split(/\s+/).filter(Boolean);
  const firstName = clean(body.firstName, 60) || parts[0] || "Website";
  const lastName = clean(body.lastName, 60) || parts.slice(1).join(" ") || "Lead";
  const email = clean(body.email, 254);
  const phone = normalizedPhone(body.phone);
  const submissions = kind === "contact" ? {
    first_name_2511: firstName,
    last_name_749b: lastName,
    email_f486: email,
    ...(phone ? { phone_da68: phone } : {}),
    short_answer_62b0: clean(body.subject, 255),
    long_answer_829a: clean(body.message, 5000),
  } : {
    single_choice_b5e0: choice(body.insuranceType, { both: "Home & Auto", auto: "Auto only", home: "Home only" }),
    first_name_1c82: firstName,
    last_name_a422: lastName,
    email_d2c5: email,
    phone_4f34: phone,
    ...(clean(body.dateOfBirth) ? { birthday_6c57: clean(body.dateOfBirth, 20) } : {}),
    short_answer_a34e: clean(body.occupation),
    address_694a: clean(body.streetAddress),
    short_answer_c7aa: clean(body.city),
    short_answer_b493: clean(body.state),
    short_answer_cde5: clean(body.zipCode, 20),
    long_answer_389c: clean(body.vehicles, 5000),
    long_answer_8e33: clean(body.additionalDrivers, 5000),
    short_answer_af9a: clean(body.currentInsurer),
    single_choice_4593: choice(body.ticketsOrAccidents, { yes: "Yes", no: "No" }),
    long_answer_439e: clean(body.ticketsDescription, 5000),
    single_choice_abc8: choice(body.homeType, {
      "single family home": "Single family home", condo: "Condo", townhouse: "Townhouse",
      "mobile home": "Mobile home", other: "Other",
    }),
    ...(clean(body.roofYear) ? { number_bfe3: Number(clean(body.roofYear)) } : {}),
    single_choice_4c5d: choice(body.ownOrRent, {
      own: "Primary residence", rent: "Rental property", landlord: "Rental property",
    }),
    single_choice_b460: choice(body.homeClaims, { yes: "Yes", no: "No" }),
    long_answer_8779: clean(body.homeClaimsExplanation, 5000),
    single_choice_517f: choice(body.hearAboutUs, {
      "search engine": "Search engine", "social media": "Social media",
      "friend or family": "Friend or family", advertisement: "Advertisement", other: "Other",
    }),
    single_choice_1ec1: choice(body.shoppingReason, {
      "better price": "Better price", "better coverage": "Better coverage",
      "new policy needed": "New policy needed", "unhappy with current insurer": "Unhappy with current insurer",
      other: "Other",
    }),
    long_answer_d2a5: clean([
      clean(body.comments, 3000),
      `Original frontend values — property type: ${clean(body.homeType) || "not provided"}; occupancy: ${clean(body.ownOrRent) || "not provided"}; heard about us: ${clean(body.hearAboutUs) || "not provided"}; shopping reason: ${clean(body.shoppingReason) || "not provided"}.`,
    ].filter(Boolean).join("\n\n"), 5000),
    form_field_0fae: clean(body.consent).toLowerCase() === "yes",
  };

  return { formId: WIX_FORM_IDS[kind], submissions };
}

async function submitLeadToWix(kind: "contact" | "quote", body: Record<string, unknown>, env: WorkerEnv) {
  if (!env.WIX_API_KEY || !env.WIX_SITE_ID) return false;
  const wixClient = createClient({
    auth: ApiKeyStrategy({ apiKey: env.WIX_API_KEY, siteId: env.WIX_SITE_ID }),
    modules: { wixFormSubmissions },
  });
  const saved = await wixClient.wixFormSubmissions.createSubmission(wixSubmission(kind, body));
  if (!saved._id || saved.status !== "CONFIRMED") throw new Error("Wix did not confirm the submission");
  return true;
}

function json(data: unknown, status = 200, cacheable = false) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheable ? `public, max-age=300, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=3600` : "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      "X-Frame-Options": "DENY",
    },
  });
}

function normalizedPhone(value: unknown) {
  const input = clean(value, 40);
  const digits = input.replace(/\D/g, "");
  if (!/^[+\d\s().-]*$/.test(input)) return "";
  if (digits.length === 10 && !input.startsWith("+")) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return input.startsWith("+") && /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : "";
}

function clean(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function rateLimited(request: Request, url: URL) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const bucket = Math.floor(Date.now() / 600000);
  const cache = await caches.open("perkins-form-rate-v2");
  const key = new Request(`${url.origin}/__rate/${encodeURIComponent(ip)}/${url.pathname.endsWith("quote") ? "quote" : "contact"}/${bucket}`);
  const previous = await cache.match(key);
  const count = previous ? Number(await previous.text()) || 0 : 0;
  if (count >= 5) return true;
  await cache.put(key, new Response(String(count + 1), { headers: { "Cache-Control": "max-age=600" } }));
  return false;
}

async function verifyTurnstile(env: WorkerEnv, token: string, request: Request) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    signal: AbortSignal.timeout(10000),
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: request.headers.get("CF-Connecting-IP") }),
  });
  const result = await response.json() as { success?: boolean };
  return result.success === true;
}

async function submitLead(request: Request, env: WorkerEnv, url: URL) {
  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) return json({ message: "Unsupported content type." }, 415);
  const declaredLength = Number(request.headers.get("Content-Length") ?? 0);
  if (declaredLength > 50_000) return json({ message: "Submission is too large." }, 413);
  if (await rateLimited(request, url)) return json({ message: "Please wait before submitting again." }, 429);
  const rawBody = await request.text();
  if (rawBody.length > 50_000) return json({ message: "Submission is too large." }, 413);
  const body = (() => { try { return JSON.parse(rawBody) as Record<string, unknown>; } catch { return null; } })();
  if (!body || typeof body !== "object" || Array.isArray(body) || clean(body.website)) return json({ message: "Invalid submission." }, 400);

  const kind: "contact" | "quote" = url.pathname.endsWith("quote") ? "quote" : "contact";
  const name = clean(body.name ?? `${clean(body.firstName)} ${clean(body.lastName)}`, 120);
  const email = clean(body.email, 254);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return json({ message: "Please provide a valid name and email." }, 400);
  if (kind === "contact" && (!clean(body.subject) || !clean(body.message))) return json({ message: "Please provide a subject and message." }, 400);
  if (kind === "quote") {
    if (["firstName", "lastName", "phone", "streetAddress", "city", "zipCode"].some(key => !clean(body[key]))) return json({ message: "Please complete the required contact and address fields." }, 400);
    if (!["both", "auto", "home"].includes(clean(body.insuranceType))) return json({ message: "Please choose a coverage type." }, 400);
    if (clean(body.consent) !== "yes") return json({ message: "Please authorize contact about your quote request." }, 400);
    const roof = clean(body.roofYear);
    if (roof && (!/^\d{4}$/.test(roof) || Number(roof) < 1900 || Number(roof) > 2100)) return json({ message: "Enter a roof year between 1900 and 2100, or leave it blank." }, 400);
    const birthday = clean(body.dateOfBirth);
    if (birthday && (!/^\d{4}-\d{2}-\d{2}$/.test(birthday) || !Number.isFinite(Date.parse(birthday)) || new Date(birthday).toISOString().slice(0, 10) !== birthday || birthday > new Date().toISOString().slice(0, 10))) return json({ message: "Please enter a valid date of birth." }, 400);
  }
  try {
    if (!await verifyTurnstile(env, clean(body.turnstileToken, 2048), request)) return json({ message: "Verification failed. Please try the verification again." }, 400);
  } catch { return json({ message: "Verification is temporarily unavailable. Please try again." }, 503); }
  if (clean(body.phone) && !normalizedPhone(body.phone)) return json({ message: "Please enter a 10-digit US phone number or an international number with country code." }, 400);
  const templateId = kind === "quote" ? env.EMAILJS_QUOTE_TEMPLATE_ID : env.EMAILJS_CONTACT_TEMPLATE_ID;
  const allowed = kind === "quote"
    ? new Set(["insuranceType", "firstName", "lastName", "email", "phone", "dateOfBirth", "streetAddress", "city", "state", "zipCode", "vehicles", "additionalDrivers", "ticketsOrAccidents", "ticketsDescription", "currentInsurer", "homeType", "ownOrRent", "homeClaims", "homeClaimsExplanation", "roofYear", "occupation", "shoppingReason", "hearAboutUs", "comments", "consent"])
    : new Set(["name", "email", "phone", "subject", "message"]);
  const safeParams = Object.fromEntries(Object.entries(body).filter(([key]) => allowed.has(key)).map(([key, value]) => [key, Array.isArray(value) ? value.map((item) => clean(item, 200)).join(", ") : clean(value)]));
  let wixSaved = false;
  let emailSent = false;
  try {
    wixSaved = await submitLeadToWix(kind, body, env);
  } catch {
    console.error(JSON.stringify({ event: "lead_delivery_failed", destination: "wix", kind }));
    wixSaved = false;
  }

  if (env.EMAILJS_SERVICE_ID && templateId && env.EMAILJS_PUBLIC_KEY) {
    try {
      const emailResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        signal: AbortSignal.timeout(15000),
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service_id: env.EMAILJS_SERVICE_ID, template_id: templateId, user_id: env.EMAILJS_PUBLIC_KEY, accessToken: env.EMAILJS_PRIVATE_KEY, template_params: { ...safeParams, formType: kind, submittedAt: new Date().toISOString() } }),
      });
      emailSent = emailResponse.ok;
    } catch {
      emailSent = false;
    }
    if (!emailSent) console.error(JSON.stringify({ event: "lead_delivery_failed", destination: "emailjs", kind }));
  }

  if (!wixSaved && !emailSent) return json({ message: "We could not send your request. Please call (602) 529-4878." }, 502);
  return json({ ok: true }, 200);
}

const starValues: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

async function getBusinessProfileReviews(env: WorkerEnv) {
  const required = [env.GOOGLE_BUSINESS_CLIENT_ID, env.GOOGLE_BUSINESS_CLIENT_SECRET, env.GOOGLE_BUSINESS_REFRESH_TOKEN, env.GOOGLE_BUSINESS_ACCOUNT_ID, env.GOOGLE_BUSINESS_LOCATION_ID];
  if (required.some((value) => !value)) return null;
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env.GOOGLE_BUSINESS_CLIENT_ID!, client_secret: env.GOOGLE_BUSINESS_CLIENT_SECRET!, refresh_token: env.GOOGLE_BUSINESS_REFRESH_TOKEN!, grant_type: "refresh_token" }) });
  if (!tokenResponse.ok) return null;
  const { access_token: accessToken } = await tokenResponse.json() as { access_token?: string };
  if (!accessToken) return null;

  const reviews: any[] = [];
  let pageToken = "";
  let averageRating = 0;
  let totalReviewCount = 0;
  do {
    const endpoint = new URL(`https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(env.GOOGLE_BUSINESS_ACCOUNT_ID!)}/locations/${encodeURIComponent(env.GOOGLE_BUSINESS_LOCATION_ID!)}/reviews`);
    endpoint.searchParams.set("pageSize", "50");
    endpoint.searchParams.set("orderBy", "updateTime desc");
    if (pageToken) endpoint.searchParams.set("pageToken", pageToken);
    const response = await fetch(endpoint, { headers: { Authorization: `Bearer ${accessToken}` } });
    if (!response.ok) return null;
    const page = await response.json() as any;
    reviews.push(...(Array.isArray(page.reviews) ? page.reviews : []));
    averageRating = Number(page.averageRating ?? averageRating);
    totalReviewCount = Number(page.totalReviewCount ?? totalReviewCount);
    pageToken = page.nextPageToken ?? "";
  } while (pageToken && reviews.length < 200);

  return {
    businessName: "The Perkins Agency",
    rating: averageRating,
    reviewCount: totalReviewCount,
    googleMapsUri: "https://www.google.com/maps/search/?api=1&query=The%20Perkins%20Agency%2C%205235%20S%20Kyrene%20Rd%20Suite%20215%2C%20Tempe%2C%20AZ%2085283",
    reviews: reviews.filter((review) => review.comment).map((review) => ({ id: review.reviewId, author: review.reviewer?.displayName ?? "Google reviewer", profilePhotoUrl: review.reviewer?.profilePhotoUrl, rating: starValues[review.starRating] ?? 0, text: review.comment, relativeTimeDescription: review.updateTime ? new Date(review.updateTime).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "Google review", googleMapsUri: "https://www.google.com/maps/search/?api=1&query=The%20Perkins%20Agency%2C%205235%20S%20Kyrene%20Rd%20Suite%20215%2C%20Tempe%2C%20AZ%2085283" })),
  };
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (["GET", "HEAD"].includes(request.method) && !url.pathname.startsWith("/api/")) {
      const normalized = url.pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "") || "/";
      const productionHost = ["theperkinsagencyaz.com", "www.theperkinsagencyaz.com"].includes(url.hostname);
      if (normalized !== url.pathname || (productionHost && (url.protocol !== "https:" || url.hostname !== "www.theperkinsagencyaz.com"))) {
        url.pathname = normalized;
        if (productionHost) { url.protocol = "https:"; url.hostname = "www.theperkinsagencyaz.com"; }
        return Response.redirect(url.toString(), 301);
      }
    }
    if (["/api/contact", "/api/quote"].includes(url.pathname)) {
      if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
      return submitLead(request, env, url);
    }
    if (url.pathname === "/api/google-reviews") {
      if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET" } });
      const cache = await caches.open("perkins-google-reviews-v1");
      const cacheKey = new Request(`${url.origin}/api/google-reviews`, { method: "GET" });
      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      const businessProfileData = await getBusinessProfileReviews(env);
      if (businessProfileData) {
        const response = json(businessProfileData, 200, true);
        await cache.put(cacheKey, response.clone());
        return response;
      }

      if (!env.GOOGLE_MAPS_API_KEY) return json({ message: "Google reviews are not configured." }, 503);

      const googleResponse = await fetch("https://places.googleapis.com/v1/places:searchText", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Goog-Api-Key": env.GOOGLE_MAPS_API_KEY, "X-Goog-FieldMask": FIELD_MASK },
        body: JSON.stringify({ textQuery: GOOGLE_PLACE_QUERY, languageCode: "en", regionCode: "US", maxResultCount: 1 }),
      });
      if (!googleResponse.ok) return json({ message: "Google reviews are temporarily unavailable." }, 502);

      const search = await googleResponse.json() as any;
      const place = Array.isArray(search.places) ? search.places[0] : null;
      if (!place) return json({ message: "The Google Business Profile could not be resolved." }, 502);
      const response = json({
        businessName: place.displayName?.text ?? "The Perkins Agency",
        rating: place.rating ?? 0,
        reviewCount: place.userRatingCount ?? 0,
        googleMapsUri: place.googleMapsUri ?? "https://www.google.com/maps/search/?api=1&query=The%20Perkins%20Agency%2C%205235%20S%20Kyrene%20Rd%20Suite%20215%2C%20Tempe%2C%20AZ%2085283",
        reviews: Array.isArray(place.reviews) ? place.reviews.map((review: any, index: number) => ({
          id: `${review.publishTime ?? index}-${review.authorAttribution?.displayName ?? "review"}`,
          author: review.authorAttribution?.displayName ?? "Google reviewer",
          authorUri: review.authorAttribution?.uri,
          profilePhotoUrl: review.authorAttribution?.photoUri,
          rating: review.rating ?? 0,
          text: review.text?.text ?? review.originalText?.text ?? "",
          relativeTimeDescription: review.relativePublishTimeDescription ?? "Google review",
          googleMapsUri: review.googleMapsUri,
        })).filter((review: any) => review.text) : [],
      }, 200, true);
      await cache.put(cacheKey, response.clone());
      return response;
    }

    if ((request.method === "GET" || request.method === "HEAD") && env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404 || !request.headers.get("Accept")?.includes("text/html")) return assetResponse;
      const notFound = await env.ASSETS.fetch(new Request(new URL("/404/index.html", url), request));
      return new Response(request.method === "HEAD" ? null : notFound.body, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" } });
    }

    return new Response("Not Found", { status: 404 });
  },
};
