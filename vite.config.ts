import { defineConfig, loadEnv } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function portfolioMetadata(siteUrl: string | undefined): Plugin {
  let origin = "";
  if (siteUrl?.trim()) {
    const url = new URL(siteUrl.trim());
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      throw new Error(
        "VITE_SITE_URL must be a bare HTTPS site origin, without credentials, a path, query, or hash.",
      );
    }
    origin = url.origin;
  }
  const socialImage = origin + "/social-preview.png";
  return {
    name: "portfolio-metadata",
    transformIndexHtml() {
      return [
        { tag: "meta", attrs: { property: "og:image", content: socialImage } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content: "Sharooq N.E - I build what you see, and what makes it work.",
          },
        },
        { tag: "meta", attrs: { name: "twitter:image", content: socialImage } },
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Sharooq N.E",
            jobTitle: "Full-Stack Software Engineer",
            ...(origin ? { url: origin + "/" } : {}),
            sameAs: [
              "https://github.com/Sharooq-Ebrahim",
              "https://www.linkedin.com/in/sharooq-n-e-96716a141/",
            ],
            knowsAbout: [
              "Go",
              "React",
              "TypeScript",
              "Microservices",
              "Backend systems",
              "Frontend development",
            ],
          }),
        },
        ...(origin
          ? [
              { tag: "link", attrs: { rel: "canonical", href: origin + "/" } },
              {
                tag: "meta",
                attrs: { property: "og:url", content: origin + "/" },
              },
            ]
          : []),
      ];
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source:
          "User-agent: *\nAllow: /\n" +
          (origin ? "Sitemap: " + origin + "/sitemap.xml\n" : ""),
      });
      if (origin)
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
            origin.replaceAll("&", "&amp;") +
            "/</loc></url></urlset>",
        });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    portfolioMetadata(loadEnv(mode, process.cwd(), "").VITE_SITE_URL),
  ],
}));
