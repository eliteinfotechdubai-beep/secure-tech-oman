import type { ReactNode } from "react";
import { HardDrivesCollectionContent } from "@/components/collection/hard-drives-collection-content";

// Collection pages that carry SEO copy written in code, keyed by /collections/<handle>.
// Most collections get their bottom copy from Shopify (custom.bottom_page); the collection
// page only uses an entry here when Shopify has none, so a page never shows both.
const COLLECTION_SEO_CONTENT: Record<string, () => ReactNode> = {
  "hard-drives": () => <HardDrivesCollectionContent />,
};

export function getCollectionSeoContent(handle: string): ReactNode {
  return Object.hasOwn(COLLECTION_SEO_CONTENT, handle) ? COLLECTION_SEO_CONTENT[handle]() : null;
}
