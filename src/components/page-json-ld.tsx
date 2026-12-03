import { SITE } from "@/lib/site";

/**
 * WebPage structured data: what the page is about and, for a page about one
 * day, which day. The BreadcrumbList comes from <Breadcrumbs>, the FAQPage
 * from <Faq>; this ties the page to the site and says what it answers.
 */
export function PageJsonLd({
  path,
  name,
  description,
  about,
  date,
}: {
  path: string;
  name: string;
  description: string;
  /** The subject, as a schema.org Thing: a person, an event. */
  about?: Record<string, unknown>;
  /** ISO date the page is about. */
  date?: string;
}) {
  const url = `${SITE.url}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url,
    url,
    name,
    description,
    inLanguage: "ro-RO",
    isPartOf: { "@id": `${SITE.url}/#website` },
    ...(about ? { about } : {}),
    ...(date ? { temporalCoverage: date } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
