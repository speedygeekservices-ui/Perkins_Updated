import { PAGE_SEO, pageSchema } from "./page-seo";
export interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: string;
  siteName?: string;
  themeColor?: string;
  robots?: string;
  noindex?: boolean;
}

const SITE_ORIGIN = "https://www.theperkinsagencyaz.com";
const DEFAULT_SOCIAL_IMAGE = `${SITE_ORIGIN}/og-perkins-agency.png`;

function upsertMeta(name: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertProperty(property: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function setPageMetadata({
  title,
  description,
  path = window.location.pathname,
  image,
  type = "website",
  siteName = "The Perkins Agency",
  themeColor,
  robots,
  noindex = false,
}: PageMetadataOptions) {
  document.querySelectorAll('script[id^="ld-"]').forEach((script) => script.remove());
  const cleanPath = path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const registered = PAGE_SEO[cleanPath];
  if (registered) { title = registered.title; description = registered.description; noindex = registered.noindex ?? false; }
  path = cleanPath;
  if (registered) setJsonLd("page", pageSchema(registered));
  document.title = title;
  upsertMeta("description", description);
  upsertMeta("robots", robots ?? (noindex ? "noindex, nofollow" : "index, follow"));

  if (themeColor) {
    upsertMeta("theme-color", themeColor);
  }

  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
  upsertCanonical(canonicalUrl);

  // Open Graph
  const fallbackImage = image ?? DEFAULT_SOCIAL_IMAGE;

  upsertProperty("og:title", title);
  upsertProperty("og:description", description);
  upsertProperty("og:type", type);
  upsertProperty("og:url", canonicalUrl);
  upsertProperty("og:site_name", siteName);
  upsertProperty("og:image", fallbackImage);
  upsertProperty("og:image:width", "1731");
  upsertProperty("og:image:height", "909");
  upsertProperty("og:image:alt", `${siteName} insurance services in Tempe, Arizona`);
  upsertProperty("og:locale", "en_US");

  // Twitter
  upsertMeta("twitter:card", fallbackImage ? "summary_large_image" : "summary");
  upsertMeta("twitter:title", title);
  upsertMeta("twitter:description", description);
  if (fallbackImage) {
    upsertMeta("twitter:image", fallbackImage);
    upsertMeta("twitter:image:alt", `${siteName} insurance services in Tempe, Arizona`);
  }
}

export function setJsonLd(id: string, data: unknown) {
  // Registered pages use the same entity graph before and after hydration.
  const registered = PAGE_SEO[window.location.pathname.replace(/\/+$/, "") || "/"];
  if (registered && id !== "page") return;
  const scriptId = `ld-${id}`;
  const existing = document.getElementById(scriptId);
  if (existing) {
    existing.remove();
  }
  const script = document.createElement("script");
  script.id = scriptId;
  script.type = "application/ld+json";
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
}
