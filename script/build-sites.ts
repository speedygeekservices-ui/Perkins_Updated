import { build as viteBuild } from "vite";
import { build as esbuild } from "esbuild";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

async function buildForSites() {
  const outputDirectory = path.resolve("dist");
  const serverDirectory = path.join(outputDirectory, "server");

  await viteBuild({
    mode: "production",
    build: { outDir: outputDirectory, emptyOutDir: true },
  });

  const ssrDirectory = path.resolve(".seo-ssr");
  await rm(ssrDirectory, { recursive: true, force: true });
  await viteBuild({ mode: "production", build: { ssr: path.resolve("src/entry-server.tsx"), outDir: ssrDirectory, emptyOutDir: true, minify: false } });
  const { render } = await import(`${pathToFileURL(path.join(ssrDirectory, "entry-server.js")).href}?v=${Date.now()}`) as { render: (route: string) => { html: string; head: string } };
  const template = await readFile(path.join(outputDirectory, "index.html"), "utf8");
  const { SEO_ROUTES, PAGE_SEO } = await import("../src/lib/page-seo.ts");
  const { BLOG_POSTS } = await import("../src/lib/blog-posts.ts");
  const indexableRoutes = [...SEO_ROUTES.filter(route => !PAGE_SEO[route].noindex), ...BLOG_POSTS.map(post => `/blog/${post.slug}`)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexableRoutes.map(route => `<url><loc>https://www.theperkinsagencyaz.com${route}</loc></url>`).join("")}</urlset>`;
  await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap, "utf8");
  for (const route of [...SEO_ROUTES, ...BLOG_POSTS.map((post) => `/blog/${post.slug}`), "/404"]) {
    const rendered = render(route);
    const document = template
      .replace(/<title>[\s\S]*?<\/title>/, "")
      .replace(/<meta name="(?:title|description|robots)"[^>]*\/?>(?:\s*)/g, "")
      .replace(/<link rel="canonical"[^>]*\/?>(?:\s*)/g, "")
      .replace(/<meta property="og:[^"]+"[^>]*\/?>(?:\s*)/g, "")
      .replace(/<meta name="twitter:[^"]+"[^>]*\/?>(?:\s*)/g, "")
      .replace(/<script id="ld-initial"[\s\S]*?<\/script>/, "")
      .replace("</head>", `    ${rendered.head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${rendered.html}</div>`);
    const destination = route === "/" ? path.join(outputDirectory, "index.html") : path.join(outputDirectory, route.slice(1), "index.html");
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, document, "utf8");
  }
  await rm(ssrDirectory, { recursive: true, force: true });

  await mkdir(serverDirectory, { recursive: true });
  const files: string[] = [];
  async function collect(directory: string) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) await collect(fullPath);
      else if (!fullPath.startsWith(serverDirectory)) files.push(fullPath);
    }
  }
  await collect(outputDirectory);

  const mimeTypes: Record<string, string> = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
    ".webp": "image/webp", ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2",
    ".xml": "application/xml; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  };
  const assets = Object.fromEntries(await Promise.all(files.map(async (file) => {
    const urlPath = `/${path.relative(outputDirectory, file).replaceAll(path.sep, "/")}`;
    return [urlPath, {
      body: (await readFile(file)).toString("base64"),
      type: mimeTypes[path.extname(file).toLowerCase()] ?? "application/octet-stream",
    }];
  })));
  const generatedAssets = path.join(outputDirectory, "site-assets.generated.ts");
  const generatedEntry = path.join(outputDirectory, "sites-worker-entry.ts");
  await writeFile(generatedAssets, `export const SITE_ASSETS = ${JSON.stringify(assets)} as const;`, "utf8");
  await writeFile(generatedEntry, `
    import app from "../server/index.ts";
    import { SITE_ASSETS } from "./site-assets.generated.ts";
    const embeddedAssets = {
      async fetch(request: Request) {
        const url = new URL(request.url);
        let key = url.pathname === "/" ? "/index.html" : url.pathname;
        if (!SITE_ASSETS[key as keyof typeof SITE_ASSETS]) key = url.pathname.replace(/\\/$/, "") + "/index.html";
        const asset = SITE_ASSETS[key as keyof typeof SITE_ASSETS];
        if (!asset) return new Response("Not Found", { status: 404 });
        const bytes = Uint8Array.from(atob(asset.body), (character) => character.charCodeAt(0));
        return new Response(request.method === "HEAD" ? null : bytes, {
          headers: { "Content-Type": asset.type, "Cache-Control": key.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache" },
        });
      },
    };
    export default { fetch(request: Request, env: Record<string, unknown>) { return app.fetch(request, { ...env, ASSETS: embeddedAssets }); } };
  `, "utf8");
  await esbuild({
    entryPoints: [generatedEntry],
    outfile: path.join(serverDirectory, "index.js"),
    bundle: true,
    format: "esm",
    platform: "browser",
    target: "es2022",
    minify: true,
  });
  await Promise.all([rm(generatedAssets, { force: true }), rm(generatedEntry, { force: true })]);

  console.log(`Sites build is ready in ${outputDirectory}`);
}

buildForSites().catch((error) => {
  console.error(error);
  process.exit(1);
});
