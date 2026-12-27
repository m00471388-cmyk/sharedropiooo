import { createFileRoute } from "@tanstack/react-router";
import { SEO_PAGE_MAP } from "@/content/seo-pages";
import { SeoPageView } from "@/components/site/SeoPageView";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const page = SEO_PAGE_MAP["mac-to-windows"]!;

export const Route = createFileRoute("/mac-to-windows")({
  head: () => ({
    ...seoMeta({ title: page.title, description: page.description, path: "/mac-to-windows", type: "article" }),
    scripts: [
      faqLd(page.faq),
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: page.h1, item: "/mac-to-windows" },
      ]),
    ],
  }),
  component: () => <SeoPageView page={page} />,
});
