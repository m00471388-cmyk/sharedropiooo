import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["share-images-online"]!;

export const Route = createFileRoute("/share-images-online")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/share-images-online", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/share-images-online" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
