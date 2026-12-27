import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/content/blog";
import { SITE } from "@/lib/site";

const BASE_URL = SITE.url;

const STATIC_PAGES: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/transfer", priority: "0.9", changefreq: "weekly" },
  { path: "/nearby", priority: "0.8", changefreq: "monthly" },
  { path: "/rooms", priority: "0.8", changefreq: "monthly" },
  { path: "/send-text", priority: "0.7", changefreq: "monthly" },
  { path: "/send-link", priority: "0.7", changefreq: "monthly" },
  { path: "/sharedrop-ai", priority: "0.6", changefreq: "monthly" },
  { path: "/how-it-works", priority: "0.8", changefreq: "monthly" },
  { path: "/security", priority: "0.7", changefreq: "monthly" },
  { path: "/privacy", priority: "0.5", changefreq: "yearly" },
  { path: "/terms", priority: "0.5", changefreq: "yearly" },
  { path: "/cookies", priority: "0.4", changefreq: "yearly" },
  { path: "/legal", priority: "0.4", changefreq: "yearly" },
  { path: "/faq", priority: "0.7", changefreq: "monthly" },
  { path: "/about", priority: "0.6", changefreq: "yearly" },
  { path: "/contact", priority: "0.5", changefreq: "yearly" },
  { path: "/abuse", priority: "0.3", changefreq: "yearly" },
  { path: "/compatibility", priority: "0.6", changefreq: "monthly" },
  { path: "/troubleshooting", priority: "0.6", changefreq: "monthly" },
  { path: "/setup-guide", priority: "0.5", changefreq: "monthly" },
  // Alternatives
  { path: "/sharedrop-alternative", priority: "0.8", changefreq: "monthly" },
  { path: "/pairdrop-alternative", priority: "0.8", changefreq: "monthly" },
  { path: "/snapdrop-alternative", priority: "0.8", changefreq: "monthly" },
  { path: "/airdrop-alternative", priority: "0.8", changefreq: "monthly" },
  { path: "/wetransfer-alternative", priority: "0.7", changefreq: "monthly" },
  // Device transfers
  { path: "/phone-to-pc", priority: "0.8", changefreq: "monthly" },
  { path: "/phone-to-laptop", priority: "0.7", changefreq: "monthly" },
  { path: "/android-to-pc", priority: "0.8", changefreq: "monthly" },
  { path: "/iphone-to-pc", priority: "0.8", changefreq: "monthly" },
  { path: "/computer-to-phone", priority: "0.7", changefreq: "monthly" },
  { path: "/android-to-iphone", priority: "0.7", changefreq: "monthly" },
  { path: "/iphone-to-android", priority: "0.7", changefreq: "monthly" },
  { path: "/mac-to-windows", priority: "0.7", changefreq: "monthly" },
  { path: "/windows-to-iphone", priority: "0.7", changefreq: "monthly" },
  { path: "/tablet-to-pc", priority: "0.6", changefreq: "monthly" },
  // File types
  { path: "/send-large-files", priority: "0.8", changefreq: "monthly" },
  { path: "/send-photos", priority: "0.7", changefreq: "monthly" },
  { path: "/send-videos", priority: "0.7", changefreq: "monthly" },
  { path: "/send-pdf", priority: "0.6", changefreq: "monthly" },
  { path: "/send-documents", priority: "0.6", changefreq: "monthly" },
  { path: "/send-zip-files", priority: "0.6", changefreq: "monthly" },
  { path: "/send-mp4", priority: "0.6", changefreq: "monthly" },
  { path: "/share-images-online", priority: "0.6", changefreq: "monthly" },
  // Blog hub
  { path: "/blog", priority: "0.8", changefreq: "weekly" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = [
          ...STATIC_PAGES.map((p) => ({
            loc: `${BASE_URL}${p.path}`,
            changefreq: p.changefreq,
            priority: p.priority,
            lastmod: undefined as string | undefined,
          })),
          ...BLOG_CATEGORIES.map((c) => ({
            loc: `${BASE_URL}/blog/category/${c.slug}`,
            changefreq: "weekly",
            priority: "0.6",
            lastmod: undefined as string | undefined,
          })),
          ...BLOG_POSTS.map((post) => ({
            loc: `${BASE_URL}/blog/${post.slug}`,
            changefreq: "monthly",
            priority: "0.7",
            lastmod: post.updatedDate ?? post.date,
          })),
        ];

        const body = urls
          .map((u) =>
            [
              "  <url>",
              `    <loc>${u.loc}</loc>`,
              u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>` : null,
              `    <changefreq>${u.changefreq}</changefreq>`,
              `    <priority>${u.priority}</priority>`,
              "  </url>",
            ]
              .filter(Boolean)
              .join("\n"),
          )
          .join("\n");

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          body,
          "</urlset>",
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
