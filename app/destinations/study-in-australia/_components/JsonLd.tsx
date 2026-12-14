import { faqs } from "@/lib/content/faqs";
import { pagePath, siteUrl } from "@/lib/site-config";

/** Strips the [text](url) and **bold** markers so structured data contains plain text. */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

/** Structured data for Google: FAQ rich results and breadcrumbs. */
export function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Destinations", item: `${siteUrl}/destinations` },
        { "@type": "ListItem", position: 3, name: "Study in Australia", item: `${siteUrl}${pagePath}` },
      ],
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
