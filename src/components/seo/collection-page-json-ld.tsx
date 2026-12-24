import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/constants";

/** A product listed on the collection page, by its Shopify handle and title. */
export type CollectionPageJsonLdProduct = { handle: string; title: string };

/**
 * CollectionPage JSON-LD for /collections/<handle>.
 *
 * `products` should be the products the grid shows on its first page, in the same order, so
 * the ItemList describes what a visitor actually sees; `totalCount` is the size of the whole
 * collection. The ItemList is left out when no products are known (empty collection, or the
 * lookup failed), rather than publishing an empty or guessed list.
 */
export function CollectionPageJsonLd({
  handle,
  title,
  description,
  products,
  totalCount,
}: {
  handle: string;
  title: string;
  description?: string;
  products?: CollectionPageJsonLdProduct[];
  totalCount?: number;
}) {
  const url = `${SITE_URL}/collections/${handle}`;
  const text = description?.trim();

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: title,
        url,
        ...(text ? { description: text } : {}),
        ...(products && products.length > 0
          ? {
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: totalCount ?? products.length,
                itemListElement: products.map((product, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  url: `${SITE_URL}/products/${product.handle}`,
                  name: product.title,
                })),
              },
            }
          : {}),
      }}
    />
  );
}
