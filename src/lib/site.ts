export const SITE = {
  name: "ShareDrop IO",
  domain: "sharedrop-io.online",
  url: "https://sharedrop-io.online",
  tagline: "Fast, private, browser-to-browser file sharing",
  description:
    "Transfer files between phones, computers and tablets directly from your browser. No app. No account. No complicated setup.",
};

export const NAV = [
  { label: "Transfer", to: "/transfer" },
  { label: "Nearby", to: "/nearby" },
  { label: "Rooms", to: "/rooms" },
  { label: "Send Text", to: "/send-text" },
  { label: "Send Link", to: "/send-link" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Blog", to: "/blog" },
] as const;


export const FOOTER_GROUPS = [
  {
    title: "Product",
    links: [
      { label: "Transfer", to: "/transfer" },
      { label: "Nearby", to: "/nearby" },
      { label: "Rooms", to: "/rooms" },
      { label: "Send Text", to: "/send-text" },
      { label: "Send Link", to: "/send-link" },
      { label: "ShareDrop AI", to: "/sharedrop-ai" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "How It Works", to: "/how-it-works" },
      { label: "FAQ", to: "/faq" },
      { label: "Security", to: "/security" },
      { label: "Blog", to: "/blog" },
      { label: "Compatibility", to: "/compatibility" },
      { label: "Troubleshooting", to: "/troubleshooting" },
      { label: "Setup Guide", to: "/setup-guide" },
    ],
  },
  {
    title: "Alternatives",
    links: [
      { label: "ShareDrop Alternative", to: "/sharedrop-alternative" },
      { label: "PairDrop Alternative", to: "/pairdrop-alternative" },
      { label: "Snapdrop Alternative", to: "/snapdrop-alternative" },
      { label: "AirDrop Alternative", to: "/airdrop-alternative" },
      { label: "WeTransfer Alternative", to: "/wetransfer-alternative" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Phone to PC", to: "/phone-to-pc" },
      { label: "Android to PC", to: "/android-to-pc" },
      { label: "iPhone to PC", to: "/iphone-to-pc" },
      { label: "Mac to Windows", to: "/mac-to-windows" },
      { label: "Send Large Files", to: "/send-large-files" },
      { label: "Send Photos", to: "/send-photos" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Report Abuse", to: "/abuse" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
      { label: "Cookies", to: "/cookies" },
      { label: "Legal", to: "/legal" },
    ],
  },
] as const;



export function seoMeta(opts: {
  title: string;
  description: string;
  path: string;
  type?: string;
  scripts?: any[];
}) {
  const { title, description, path, type = "website", scripts = [] } = opts;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE.url}${path}` },
      { property: "og:type", content: type },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}${path}` }],
    scripts,
  };
}

export function breadcrumbLd(items: { name: string; item: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: `${SITE.url}${it.item}`,
      })),
    }),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
  };
}

export function softwareAppLd(opts: { name: string; description: string; path: string }) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: opts.name,
      url: `${SITE.url}${opts.path}`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web, Android, iOS, Windows, macOS, Linux",
      description: opts.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    }),
  };
}
