import Link from "next/link";
import { ArrowRight, PackageSearch } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProductsEmptyStateProps = {
  /** What the grid was filtered by. Picks the title and hint. */
  context:
    | { type: "search"; query: string }
    | { type: "brand"; brand: string }
    | { type: "section"; title: string }
    | { type: "category" };
  /**
   * Runs before navigating to /products. On /products itself the URL may not change,
   * so the grid resets its own filters here.
   */
  onBrowseAll?: () => void;
};

const SOURCE_HINT =
  "We're adding new stock soon. Explore our other products, or contact us to source a specific item.";

function getCopy(context: ProductsEmptyStateProps["context"]) {
  switch (context.type) {
    case "search":
      return {
        title: `No results for "${context.query}"`,
        hint: "Try a different keyword or browse all products.",
      };
    case "brand":
      return { title: `No ${context.brand} products yet`, hint: SOURCE_HINT };
    case "section":
      return { title: `No products in ${context.title} yet`, hint: SOURCE_HINT };
    case "category":
      return { title: "No products in this category yet", hint: SOURCE_HINT };
  }
}

export function ProductsEmptyState({ context, onBrowseAll }: ProductsEmptyStateProps) {
  const { title, hint } = getCopy(context);

  return (
    <div className="flex flex-col items-center justify-center px-4 py-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none">
      {/* Floating icon with a soft pulse ring behind it. */}
      <div className="relative mb-6 flex size-28 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-brand-400/25 animate-ping [animation-duration:2.5s] motion-reduce:animate-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-brand-400/15"
        />
        <div className="animate-float relative flex size-20 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-brand-400/30">
          <PackageSearch className="size-9 text-brand-700" aria-hidden="true" />
        </div>
      </div>

      <h3 className="font-heading text-xl font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">{hint}</p>

      <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          href="/products"
          onClick={onBrowseAll}
          className={cn(buttonVariants({ variant: "accent", size: "lg" }), "group px-6")}
        >
          Browse all products
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
        <Link
          href="/contact"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "px-6")}
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
