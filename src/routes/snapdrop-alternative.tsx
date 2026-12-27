import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["snapdrop-alternative"]!;

export const Route = createFileRoute("/snapdrop-alternative")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/snapdrop-alternative", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/snapdrop-alternative" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
