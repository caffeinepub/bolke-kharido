import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import { getProductById } from "../data/products";
import { playDing } from "../hooks/useVoice";

export function Cart() {
  const navigate = useNavigate();
  const { lang, t } = useApp();
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((sum, entry) => {
    const p = getProductById(entry.productId);
    return sum + (p ? Number(p.price) * entry.quantity : 0);
  }, 0);

  const handleRemove = (productId: bigint, name: string) => {
    removeFromCart(productId);
    playDing();
    toast.success(t(`${name} हटाया गया`, `${name} removed`));
  };

  const handleOrder = () => {
    clearCart();
    navigate({ to: "/order-success" });
  };

  return (
    <main className="min-h-screen pb-40">
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center gap-3">
        <button
          type="button"
          data-ocid="nav.button"
          onClick={() => navigate({ to: "/" })}
          className="tap-target flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-display font-bold text-xl">{t("कार्ट", "Cart")}</h1>
      </div>

      <div className="px-4 py-6">
        {cart.length === 0 ? (
          <motion.div
            data-ocid="cart.empty_state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <ShoppingBag
              size={64}
              className="mx-auto text-muted-foreground/40 mb-4"
            />
            <p className="text-xl font-semibold text-muted-foreground">
              {t("कार्ट खाली है", "Cart is empty")}
            </p>
            <button
              type="button"
              data-ocid="nav.button"
              onClick={() => navigate({ to: "/" })}
              className="mt-6 bg-primary text-primary-foreground rounded-xl px-6 py-3 font-semibold tap-target"
            >
              {t("खरीदारी शुरू करें", "Start Shopping")}
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {cart.map((entry, i) => {
                const product = getProductById(entry.productId);
                const name = product
                  ? lang === "hi"
                    ? product.name.hi
                    : product.name.en
                  : entry.productId.toString();
                const price = product ? Number(product.price) : 0;
                return (
                  <motion.div
                    key={entry.productId.toString()}
                    data-ocid={`cart.item.${i + 1}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center gap-4 bg-card rounded-2xl shadow-card p-3"
                  >
                    {product && (
                      <img
                        src={product.imageUrl}
                        alt={name}
                        className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-base leading-tight line-clamp-2">
                        {name}
                      </p>
                      <p className="text-2xl font-bold text-primary mt-1">
                        ₹{price.toLocaleString("en-IN")}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {t("मात्रा", "Qty")}: {entry.quantity}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-ocid={`cart.delete_button.${i + 1}`}
                      onClick={() => handleRemove(entry.productId, name)}
                      className="tap-target flex items-center justify-center text-destructive rounded-xl bg-destructive/10 hover:bg-destructive/20 transition-colors w-12 h-12"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-semibold">{t("कुल", "Total")}</span>
            <span className="text-3xl font-bold text-primary">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>
          <motion.button
            data-ocid="cart.primary_button"
            whileTap={{ scale: 0.97 }}
            onClick={handleOrder}
            className="w-full bg-accent text-accent-foreground rounded-2xl py-4 font-bold text-xl tap-target"
          >
            {t("ऑर्डर करें", "Place Order")}
          </motion.button>
        </div>
      )}
    </main>
  );
}
