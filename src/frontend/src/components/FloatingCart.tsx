import { useNavigate } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";

export function FloatingCart() {
  const { t } = useApp();
  const navigate = useNavigate();
  const { totalItems } = useCart();

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.button
          data-ocid="cart.button"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => navigate({ to: "/cart" })}
          className="fixed bottom-6 right-4 z-50 flex items-center gap-2 bg-accent text-accent-foreground rounded-full px-5 py-4 shadow-xl font-semibold text-base"
        >
          <ShoppingCart size={22} />
          <span>{t("कार्ट", "Cart")}</span>
          <span className="bg-secondary text-secondary-foreground rounded-full min-w-[26px] h-[26px] flex items-center justify-center text-sm font-bold px-1">
            {totalItems}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
