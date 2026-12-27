import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["computer-to-phone"]!;

export const Route = createFileRoute("/computer-to-phone")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/computer-to-phone", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/computer-to-phone" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
