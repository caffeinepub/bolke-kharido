import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";
import { getProductImage } from "../data/productImages";
import {
  useCart,
  useCartTotal,
  useClearCart,
  useProducts,
  useRemoveFromCart,
} from "../hooks/useQueries";
import { playDing } from "../hooks/useVoice";

export function Cart() {
  const navigate = useNavigate();
  const { lang, t } = useApp();
  const { data: cart, isLoading } = useCart();
  const { data: total } = useCartTotal();
  const { data: allProducts } = useProducts();
  const removeFromCart = useRemoveFromCart();
  const clearCart = useClearCart();

  const getProduct = (productId: bigint) =>
    allProducts?.find((p) => p.id === productId);

  const handleRemove = async (productId: bigint) => {
    try {
      await removeFromCart.mutateAsync(productId);
      playDing();
      toast.success(t("आइटम हटाया गया", "Item removed"));
    } catch {
      toast.error(t("कुछ गलत हुआ", "Something went wrong"));
    }
  };

  const handleOrder = async () => {
    try {
      await clearCart.mutateAsync();
      navigate({ to: "/order-success" });
    } catch {
      toast.error(t("ऑर्डर नहीं हो सका", "Order could not be placed"));
    }
  };

  return (
    <main className="min-h-screen pb-40">
      {/* Header */}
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
        <h1 className="font-display font-bold text-xl">{t("कार्ट", "Cart")}</h1>
      </div>

      <div className="px-4 py-6">
        {isLoading ? (
          <div data-ocid="cart.loading_state" className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3">
                <Skeleton className="w-20 h-20 rounded-xl flex-shrink-0" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-7 w-1/2 mt-2" />
                </div>
              </div>
            ))}
          </div>
        ) : !cart || cart.length === 0 ? (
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
              {cart.map((item, i) => {
                const product = getProduct(item.productId);
                const name = product
                  ? lang === "hi"
                    ? product.name.hi
                    : product.name.en
                  : item.productId.toString();
                const price = product ? Number(product.price) : 0;
                const imageUrl = getProductImage(item.productId);

                return (
                  <motion.div
                    key={item.productId.toString()}
                    data-ocid={`cart.item.${i + 1}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    className="flex items-center gap-4 bg-card rounded-2xl shadow-card p-3"
                  >
                    <img
                      src={imageUrl}
                      alt={name}
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-base leading-tight line-clamp-2">
                        {name}
                      </p>
                      <p className="text-2xl font-bold text-primary mt-1">
                        ₹{price.toLocaleString("en-IN")}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {t("मात्रा", "Qty")}: {Number(item.quantity)}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-ocid={`cart.delete_button.${i + 1}`}
                      onClick={() => handleRemove(item.productId)}
                      className="tap-target flex items-center justify-center text-destructive rounded-xl bg-destructive/10 hover:bg-destructive/20 transition-colors w-12 h-12"
                      aria-label={t(`${name} हटाएं`, `Remove ${name}`)}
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

      {/* Checkout Bar */}
      {cart && cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-semibold">{t("कुल", "Total")}</span>
            <span className="text-3xl font-bold text-primary">
              ₹{Number(total ?? BigInt(0)).toLocaleString("en-IN")}
            </span>
          </div>
          <motion.button
            data-ocid="cart.primary_button"
            whileTap={{ scale: 0.97 }}
            onClick={handleOrder}
            disabled={clearCart.isPending}
            className="w-full bg-accent text-accent-foreground rounded-2xl py-4 font-bold text-xl tap-target disabled:opacity-60 transition-opacity"
            aria-label={t("ऑर्डर करें", "Place Order")}
          >
            {clearCart.isPending
              ? t("ऑर्डर हो रहा है...", "Placing order...")
              : t("ऑर्डर करें", "Place Order")}
          </motion.button>
        </div>
      )}
    </main>
  );
}
