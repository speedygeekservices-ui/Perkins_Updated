import { renderToString } from "react-dom/server";
import App from "./App";
import { PAGE_SEO, pageSchema } from "./lib/page-seo";
import { BLOG_POSTS } from "./lib/blog-posts";
import { SITE } from "./lib/site";

const escape = (value: string) => value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
export function render(path: string) {
  const cleanPath = path.split("?")[0].replace(/\/$/, "") || "/";
  const post = BLOG_POSTS.find(item => `/blog/${item.slug}` === cleanPath);
  const seo = post ? { title:`${post.title} | The Perkins Agency`, description:post.description, path:cleanPath, h1:post.title } : PAGE_SEO[cleanPath];
  const resolved = seo ?? { title:"Page Not Found | The Perkins Agency", description:"The requested page could not be found.", path:cleanPath, h1:"Page Not Found", noindex:true };
  const canonical = `${SITE.domain}${cleanPath === "/" ? "/" : cleanPath}`;
  const article = post ? {"@context":"https://schema.org","@type":"Article",headline:post.title,description:post.description,datePublished:post.published,dateModified:post.updated,mainEntityOfPage:canonical,author:{"@type":"Organization",name:SITE.name}} : null;
  const base = pageSchema(resolved);
  const schema = article ? { ...base, "@graph": [...base["@graph"], article] } : base;
  const head = `<title>${escape(resolved.title)}</title><meta name="description" content="${escape(resolved.description)}"><meta name="robots" content="${resolved.noindex ? "noindex, follow" : "index, follow"}"><link rel="canonical" href="${canonical}"><meta property="og:type" content="${post ? "article" : "website"}"><meta property="og:title" content="${escape(resolved.title)}"><meta property="og:description" content="${escape(resolved.description)}"><meta property="og:url" content="${canonical}"><meta property="og:site_name" content="${SITE.name}"><meta property="og:image" content="${SITE.domain}/og-perkins-agency.png"><meta name="twitter:image" content="${SITE.domain}/og-perkins-agency.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(resolved.title)}"><meta name="twitter:description" content="${escape(resolved.description)}"><script id="ld-prerender" type="application/ld+json">${JSON.stringify(schema).replace(/</g,"\\u003c")}</script>`;
  return { html: renderToString(<App ssrPath={cleanPath} />), head };
}
