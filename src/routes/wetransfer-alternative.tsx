import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["wetransfer-alternative"]!;

export const Route = createFileRoute("/wetransfer-alternative")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/wetransfer-alternative", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/wetransfer-alternative" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
