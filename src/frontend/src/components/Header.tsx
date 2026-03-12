import { useNavigate } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useCart } from "../hooks/useQueries";

export function Header() {
  const { lang, setLang, t } = useApp();
  const navigate = useNavigate();
  const { data: cart } = useCart();
  const cartCount =
    cart?.reduce((sum, item) => sum + Number(item.quantity), 0) ?? 0;

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          type="button"
          data-ocid="nav.link"
          onClick={() => navigate({ to: "/" })}
          className="font-display font-bold text-xl leading-tight"
          aria-label={t("होम पर जाएं", "Go to Home")}
        >
          <span className="text-secondary">बोलकर</span> <span>खरीदो</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <div
            className="flex rounded-full border-2 border-primary-foreground/30 overflow-hidden"
            aria-label="Language selector"
          >
            <button
              type="button"
              data-ocid="lang.toggle"
              onClick={() => setLang("hi")}
              className={`px-3 py-1.5 text-sm font-semibold transition-colors tap-target flex items-center ${
                lang === "hi"
                  ? "bg-primary-foreground text-primary"
                  : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
              aria-pressed={lang === "hi"}
            >
              हि
            </button>
            <button
              type="button"
              data-ocid="lang.toggle"
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 text-sm font-semibold transition-colors tap-target flex items-center ${
                lang === "en"
                  ? "bg-primary-foreground text-primary"
                  : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>

          {/* Cart Icon */}
          <button
            type="button"
            data-ocid="cart.button"
            onClick={() => navigate({ to: "/cart" })}
            className="relative tap-target flex items-center justify-center rounded-full bg-secondary/20 hover:bg-secondary/30 transition-colors p-2"
            aria-label={t(
              `कार्ट (${cartCount} आइटम)`,
              `Cart (${cartCount} items)`,
            )}
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
