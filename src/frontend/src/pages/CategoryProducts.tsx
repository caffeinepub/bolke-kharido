import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { FloatingCart } from "../components/FloatingCart";
import { ProductCard } from "../components/ProductCard";
import { useApp } from "../context/AppContext";
import { CATEGORIES, getProductsByCategory } from "../data/products";

export function CategoryProducts() {
  const { id } = useParams({ from: "/category/$id" });
  const navigate = useNavigate();
  const { lang, t } = useApp();
  const categoryId = BigInt(id);
  const products = getProductsByCategory(categoryId);
  const category = CATEGORIES.find((c) => c.id === categoryId);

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
        <div className="flex items-center gap-2">
          {category && <span className="text-3xl">{category.icon}</span>}
          <h1 className="font-display font-bold text-xl">
            {category
              ? lang === "hi"
                ? category.name.hi
                : category.name.en
              : t("उत्पाद", "Products")}
          </h1>
        </div>
      </div>

      <div className="px-4 py-6">
        {products.length > 0 ? (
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
          <motion.div
            data-ocid="products.empty_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-5xl mb-4">🛒</p>
            <p className="text-xl font-semibold text-muted-foreground">
              {t("कोई उत्पाद नहीं मिला", "No products found")}
            </p>
          </motion.div>
        )}
      </div>

      <FloatingCart />
    </main>
  );
}
