import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { FloatingCart } from "../components/FloatingCart";
import { ProductCard } from "../components/ProductCard";
import { useApp } from "../context/AppContext";
import { useSearchProducts } from "../hooks/useQueries";

export function SearchResults() {
  const { q } = useSearch({ from: "/search" });
  const navigate = useNavigate();
  const { t } = useApp();
  const { data: products, isLoading } = useSearchProducts(q ?? "");

  return (
    <main className="min-h-screen pb-24">
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center gap-3">
        <button
          type="button"
          data-ocid="nav.button"
          onClick={() => navigate({ to: "/" })}
          className="tap-target flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
          aria-label={t("वापस", "Back")}
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="font-display font-bold text-xl">
            {t("खोज परिणाम", "Search Results")}
          </h1>
          {q && <p className="text-muted-foreground text-sm">"{q}"</p>}
        </div>
      </div>

      <div className="px-4 py-6">
        {isLoading ? (
          <div
            className="grid grid-cols-2 gap-4"
            data-ocid="search.loading_state"
          >
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <Skeleton className="h-4 mt-2" />
                <Skeleton className="h-6 mt-1 w-2/3" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {products.map((product, i) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={i + 1}
              />
            ))}
          </div>
        ) : (
          <div data-ocid="search.empty_state" className="text-center py-16">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl font-semibold text-muted-foreground">
              {t("कोई परिणाम नहीं मिला", "No results found")}
            </p>
          </div>
        )}
      </div>

      <FloatingCart />
    </main>
  );
}
