import { build as viteBuild } from "vite";
import { build as esbuild } from "esbuild";
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist/wix/client");
const serverOutputDirectory = path.resolve("dist/wix/server");
const supportedExtensions = new Set([
  ".html", ".htm", ".css", ".js", ".mjs", ".cjs", ".jsx", ".map",
  ".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".ico", ".avif", ".bmp",
  ".woff", ".woff2", ".ttf", ".otf", ".eot", ".json", ".xml", ".txt", ".md",
]);

const SITE_ORIGIN = "https://www.theperkinsagencyaz.com";
const SOCIAL_IMAGE = `${SITE_ORIGIN}/og-perkins-agency.png`;
const staticRoutes = [
  ["/commercial", "Commercial Insurance in Tempe, AZ | The Perkins Agency", "Compare business owners, general liability, commercial property, workers’ compensation, commercial auto, cyber, and professional liability coverage in Tempe."],
  ["/personal", "Personal Insurance in Tempe, AZ | Auto, Home & Umbrella", "Compare auto, homeowners, renters, condo, umbrella, landlord, specialty vehicle, valuables, flood, and earthquake insurance in Tempe and Greater Phoenix."],
  ["/life", "Life Insurance in Tempe, AZ | Term, Whole & Universal Life", "Compare term, whole, universal, final expense, key person, and buy-sell life insurance with The Perkins Agency in Tempe."],
  ["/medical", "Health Insurance in Tempe, AZ | Group Benefits & Medicare", "Ask about individual health, group benefits, Medicare, disability, long-term care, dental, vision, and supplemental coverage in Tempe."],
  ["/blog", "Tempe Insurance Blog | Local Coverage Guidance", "Read local insurance guidance for Tempe and Greater Phoenix covering auto, home, business, life, health, deductibles, and savings."],
  ["/contact", "Contact The Perkins Agency | Insurance Guidance in Tempe, AZ", "Contact The Perkins Agency in Tempe for personal, commercial, life, and health insurance guidance across Greater Phoenix."],
  ["/disclosures", "Terms, Privacy & Insurance Disclosures | The Perkins Agency", "Review website terms, privacy practices, insurance quote limitations, licensing, compensation, health inquiry, and consumer disclosures."],
  ["/blog/arizona-auto-insurance-renewal-checklist", "What Arizona Drivers Should Review Before Renewing Auto Insurance | The Perkins Agency", "An Arizona auto insurance renewal checklist covering liability limits, UM/UIM, deductibles, vehicle use, drivers, discounts, and comparison shopping."],
  ["/blog/arizona-home-insurance-weather-guide", "Home Insurance in Arizona: Heat, Monsoons, and Replacement Cost Basics | The Perkins Agency", "Learn how Arizona homeowners can review dwelling limits, replacement cost, deductibles, monsoon damage, water losses, flood coverage, and home inventories."],
  ["/blog/arizona-business-insurance-core-policies", "Business Insurance in Arizona: Core Policies for Small Teams | The Perkins Agency", "An Arizona small-business guide to general liability, property, workers’ compensation, commercial auto, cyber, professional liability, and continuity planning."],
] as const;

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function routeShell(source: string, route: string, title: string, description: string) {
  const canonical = `${SITE_ORIGIN}${route}`;
  const escapedTitle = escapeHtml(title);
  const escapedDescription = escapeHtml(description);
  const schema = JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: title, url: canonical, description, isPartOf: { "@type": "WebSite", name: "The Perkins Agency", url: `${SITE_ORIGIN}/` } });
  return source
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${escapedTitle}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapedDescription}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapedTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapedDescription}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${SOCIAL_IMAGE}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapedTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapedDescription}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${SOCIAL_IMAGE}" />`)
    .replace(/<script id="ld-initial" type="application\/ld\+json">[\s\S]*?<\/script>/, `<script id="ld-initial" type="application/ld+json">${schema}</script>`);
}

async function listFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  }));
  return nested.flat();
}

async function buildForWix() {
  await rm(outputDirectory, { recursive: true, force: true });
  await rm(serverOutputDirectory, { recursive: true, force: true });
  process.env.VITE_WIX_STATIC = "true";

  await viteBuild({
    mode: "wix",
    build: { outDir: outputDirectory, emptyOutDir: true },
  });

  const rootHtmlPath = path.join(outputDirectory, "index.html");
  const rootHtml = await readFile(rootHtmlPath, "utf8");
  for (const [route, title, description] of staticRoutes) {
    const routeDirectory = path.join(outputDirectory, route.slice(1));
    await mkdir(routeDirectory, { recursive: true });
    await writeFile(path.join(routeDirectory, "index.html"), routeShell(rootHtml, route, title, description), "utf8");
  }

  await esbuild({
    entryPoints: ["server/index.ts"],
    outfile: path.join(serverOutputDirectory, "index.js"),
    bundle: true,
    format: "esm",
    platform: "browser",
    target: "es2022",
    minify: true,
  });

  const files = await listFiles(outputDirectory);
  let totalBytes = 0;
  for (const file of files) {
    const extension = path.extname(file).toLowerCase();
    if (!supportedExtensions.has(extension)) {
      throw new Error(`Wix does not accept this file type: ${path.relative(outputDirectory, file)}`);
    }
    const fileSize = (await stat(file)).size;
    if (fileSize > 3 * 1024 * 1024) {
      throw new Error(`Wix's 3 MB file limit is exceeded by: ${path.relative(outputDirectory, file)}`);
    }
    totalBytes += fileSize;
  }

  if (totalBytes > 20 * 1024 * 1024) {
    throw new Error(`Wix's 20 MB upload limit is exceeded (${(totalBytes / 1024 / 1024).toFixed(2)} MB).`);
  }

  console.log(`Wix client is ready: ${outputDirectory}`);
  console.log(`Wix worker is ready: ${serverOutputDirectory}`);
  console.log(`${files.length} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MB total`);
}

buildForWix().catch((error) => {
  console.error(error);
  process.exit(1);
});
