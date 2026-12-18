import { JsonLd } from "@/components/seo/json-ld";
import { findBrandByName } from "@/components/layout/header/brand-menu-data";
import { SITE_URL } from "@/lib/constants";
import type { Product } from "@/lib/data/types";
import { productImageUrls } from "@/lib/product-image";

function absoluteUrl(url: string) {
  return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url}`;
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

// The short description is cut from Shopify's descriptionHtml with the tags stripped, so it
// still holds entities ("Enterprise &amp; Data Center"). JSON-LD wants the plain text.
function decodeHtmlEntities(text: string) {
  return text
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body: string) => {
      if (body[0] !== "#") return NAMED_ENTITIES[body.toLowerCase()] ?? entity;
      const code =
        body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isInteger(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
    })
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Product JSON-LD for /products/<handle>, from the product's real Shopify data only.
 *
 * - sku: the variant's own SKU. The handle is never used as a stand-in.
 * - brand: the Shopify vendor, only when it is one of the site's known brands, so a
 *   placeholder vendor never shows up as a brand.
 * - No `offers`. Products are sold by quote request: the site shows no price, Shopify holds
 *   no real prices and stock is not tracked, so no Offer (price or availability) can be
 *   stated truthfully. Add one only once a real price is shown on the page.
 */
export function ProductJsonLd({ product }: { product: Product }) {
  const url = `${SITE_URL}/products/${product.id}`;
  const images = productImageUrls(product.images).map(absoluteUrl);
  const description = product.description ? decodeHtmlEntities(product.description) : undefined;
  const sku = product.sku?.trim();
  const vendor = product.vendor?.trim();
  const brand = vendor && findBrandByName(vendor) ? vendor : undefined;
  const category = product.productType?.trim();

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${url}#product`,
        name: product.name,
        url,
        ...(description ? { description } : {}),
        ...(images.length > 0 ? { image: images } : {}),
        ...(sku ? { sku } : {}),
        ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
        ...(category ? { category } : {}),
      }}
    />
  );
}
