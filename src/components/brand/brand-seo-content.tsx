import type { ReactNode } from "react";
import { DahuaBrandContent } from "@/components/brand/dahua-brand-content";
import { ImouBrandContent } from "@/components/brand/imou-brand-content";
import { RuijieBrandContent } from "@/components/brand/ruijie-brand-content";
import { SeagateBrandContent } from "@/components/brand/seagate-brand-content";
import { ToshibaBrandContent } from "@/components/brand/toshiba-brand-content";
import { UnvBrandContent } from "@/components/brand/unv-brand-content";

// Brand pages that carry SEO copy below the grid, keyed by canonical /brands/<slug>.
// Every other brand page renders exactly as before.
const BRAND_SEO_CONTENT: Record<string, () => ReactNode> = {
  dahua: () => <DahuaBrandContent />,
  imou: () => <ImouBrandContent />,
  ruijie: () => <RuijieBrandContent />,
  seagate: () => <SeagateBrandContent />,
  toshiba: () => <ToshibaBrandContent />,
  unv: () => <UnvBrandContent />,
};

export function getBrandSeoContent(slug: string): ReactNode {
  return Object.hasOwn(BRAND_SEO_CONTENT, slug) ? BRAND_SEO_CONTENT[slug]() : null;
}
