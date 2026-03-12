import { useNavigate } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";

export function Header() {
  const { lang, setLang } = useApp();
  const navigate = useNavigate();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          type="button"
          data-ocid="nav.link"
          onClick={() => navigate({ to: "/" })}
          className="font-display font-bold text-xl leading-tight"
        >
          <span className="text-secondary">बोलकर</span> <span>खरीदो</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="flex rounded-full border-2 border-primary-foreground/30 overflow-hidden">
            <button
              type="button"
              data-ocid="lang.toggle"
              onClick={() => setLang("hi")}
              className={`px-3 py-1.5 text-sm font-semibold transition-colors tap-target ${lang === "hi" ? "bg-primary-foreground text-primary" : "text-primary-foreground/80"}`}
              aria-pressed={lang === "hi"}
            >
              हि
            </button>
            <button
              type="button"
              data-ocid="lang.toggle"
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 text-sm font-semibold transition-colors tap-target ${lang === "en" ? "bg-primary-foreground text-primary" : "text-primary-foreground/80"}`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            data-ocid="cart.button"
            onClick={() => navigate({ to: "/cart" })}
            className="relative tap-target flex items-center justify-center rounded-full bg-secondary/20 hover:bg-secondary/30 transition-colors p-2"
          >
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
