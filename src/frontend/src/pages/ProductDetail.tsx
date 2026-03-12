import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingCart, Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import { getProductById } from "../data/products";
import { playDing, useTTS } from "../hooks/useVoice";

export function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { lang, t } = useApp();
  const { addToCart } = useCart();
  const { speak } = useTTS();
  const [quantity, setQuantity] = useState(1);

  const product = getProductById(BigInt(id));

  if (!product) {
    return (
      <main
        className="flex flex-col items-center justify-center min-h-screen p-4"
        data-ocid="product.error_state"
      >
        <p className="text-5xl mb-4">😕</p>
        <p className="text-xl font-semibold">
          {t("उत्पाद नहीं मिला", "Product not found")}
        </p>
        <button
          type="button"
          data-ocid="nav.button"
          onClick={() => navigate({ to: "/" })}
          className="mt-4 bg-primary text-primary-foreground rounded-xl px-6 py-3 font-semibold tap-target"
        >
          {t("होम जाएं", "Go Home")}
        </button>
      </main>
    );
  }

  const name = lang === "hi" ? product.name.hi : product.name.en;
  const description =
    lang === "hi" ? product.description.hi : product.description.en;

  const handleListen = () =>
    speak(
      `${name}. ${description}. ${t("कीमत", "Price")} ${Number(product.price)} ${t("रुपये", "rupees")}`,
      lang,
    );

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product.id);
    playDing();
    toast.success(t(`${name} कार्ट में जोड़ा`, `${name} added to cart`));
  };

  return (
    <main className="min-h-screen pb-32">
      <div className="px-4 pt-4 pb-2">
        <button
          type="button"
          data-ocid="nav.button"
          onClick={() => navigate({ to: "/" })}
          className="tap-target flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label={t("वापस", "Back")}
        >
          <ArrowLeft size={22} />
          <span className="font-medium">{t("वापस", "Back")}</span>
        </button>
      </div>
      <div className="px-4">
        <img
          src={product.imageUrl}
          alt={name}
          className="w-full rounded-2xl aspect-square object-cover shadow-card"
        />
      </div>
      <div className="px-4 py-5">
        <h1 className="font-display font-bold text-2xl leading-tight">
          {name}
        </h1>
        <div className="flex items-center justify-between mt-3">
          <p className="text-4xl font-bold text-primary">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </p>
          <button
            type="button"
            data-ocid="product.button"
            onClick={handleListen}
            className="flex items-center gap-2 bg-secondary text-secondary-foreground rounded-xl px-4 py-3 font-semibold tap-target hover:bg-secondary/80 transition-colors"
          >
            <Volume2 size={20} />
            <span>{t("सुनें", "Listen")}</span>
          </button>
        </div>
        {description && (
          <p className="mt-4 text-muted-foreground text-base leading-relaxed">
            {description}
          </p>
        )}
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-4 shadow-xl">
        <div className="flex items-center justify-center gap-6 mb-4">
          <button
            type="button"
            data-ocid="product.secondary_button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-14 h-14 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
          >
            <Minus size={24} />
          </button>
          <span className="text-3xl font-bold w-10 text-center">
            {quantity}
          </span>
          <button
            type="button"
            data-ocid="product.secondary_button"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-14 h-14 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
          >
            <Plus size={24} />
          </button>
        </div>
        <motion.button
          data-ocid="product.primary_button"
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className="w-full bg-accent text-accent-foreground rounded-2xl py-4 flex items-center justify-center gap-3 font-bold text-lg tap-target"
        >
          <ShoppingCart size={24} />
          <span>{t("कार्ट में डालें", "Add to Cart")}</span>
        </motion.button>
      </div>
    </main>
  );
}
