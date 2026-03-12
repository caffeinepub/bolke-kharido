import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { FloatingCart } from "../components/FloatingCart";
import { ProductCard } from "../components/ProductCard";
import { useApp } from "../context/AppContext";
import { searchProducts } from "../data/products";

export function SearchResults() {
  const navigate = useNavigate();
  const { t } = useApp();
  const { q } = useSearch({ from: "/search" });
  const results = q ? searchProducts(q) : [];

  return (
    <main className="min-h-screen pb-24">
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center gap-3">
        <button
          type="button"
          data-ocid="nav.button"
          onClick={() => navigate({ to: "/" })}
          className="tap-target flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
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
        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {results.map((product, i) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={i + 1}
              />
            ))}
          </div>
        ) : (
          <motion.div
            data-ocid="search.empty_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl font-semibold text-muted-foreground">
              {t("कोई परिणाम नहीं मिला", "No results found")}
            </p>
          </motion.div>
        )}
      </div>
      <FloatingCart />
    </main>
  );
}
