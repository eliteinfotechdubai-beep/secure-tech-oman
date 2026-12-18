import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/constants";

/** One step of the trail. `href` is a site path ("/collections/storage"); "/" is the homepage. */
export type BreadcrumbJsonLdItem = { label: string; href: string };

/**
 * BreadcrumbList JSON-LD for a trail, Home first, current page last.
 *
 * Rendered by the visible <Breadcrumb> from the same list it draws, so the markup always
 * matches the trail on the page and each page gets exactly one BreadcrumbList. Pages should
 * use <Breadcrumb> rather than rendering this directly.
 */
export function BreadcrumbJsonLd({ items }: { items: BreadcrumbJsonLdItem[] }) {
  if (items.length === 0) return null;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: item.href === "/" ? SITE_URL : `${SITE_URL}${item.href}`,
        })),
      }}
    />
  );
}
