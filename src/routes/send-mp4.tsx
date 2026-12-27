import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["send-mp4"]!;

export const Route = createFileRoute("/send-mp4")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/send-mp4", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/send-mp4" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
