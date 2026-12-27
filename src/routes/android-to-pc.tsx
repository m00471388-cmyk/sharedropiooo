import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["android-to-pc"]!;

export const Route = createFileRoute("/android-to-pc")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/android-to-pc", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/android-to-pc" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
