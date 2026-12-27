import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["send-videos"]!;

export const Route = createFileRoute("/send-videos")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/send-videos", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/send-videos" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
