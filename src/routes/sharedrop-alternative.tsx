import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["sharedrop-alternative"]!;

export const Route = createFileRoute("/sharedrop-alternative")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/sharedrop-alternative", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/sharedrop-alternative" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} parent={{ label: "Compare", to: "/blog" }} />,
});
