import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import { useTTS } from "../hooks/useVoice";

export function OrderSuccess() {
  const navigate = useNavigate();
  const { lang, t } = useApp();
  const { speak } = useTTS();

  useEffect(() => {
    const timer = setTimeout(() => {
      speak(
        lang === "hi"
          ? "आपका ऑर्डर हो गया। धन्यवाद!"
          : "Your order has been placed. Thank you!",
        lang,
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [lang, speak]);

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      data-ocid="order.success_state"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mb-8"
      >
        <CheckCircle2
          size={120}
          className="text-accent mx-auto"
          strokeWidth={1.5}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="font-display font-bold text-5xl text-foreground mb-2">
          {t("धन्यवाद!", "Thank You!")}
        </h1>
        <p className="text-2xl text-muted-foreground font-medium mb-2">
          {t("आपका ऑर्डर हो गया", "Your order has been placed")}
        </p>
        <p className="text-base text-muted-foreground">
          {t("जल्द ही डिलीवर किया जाएगा", "Will be delivered soon")}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 flex flex-col gap-4 w-full max-w-xs"
      >
        <button
          type="button"
          data-ocid="order.primary_button"
          onClick={() => navigate({ to: "/" })}
          className="bg-primary text-primary-foreground rounded-2xl py-4 font-bold text-xl tap-target w-full"
          aria-label={t("होम जाएं", "Go Home")}
        >
          🏠 {t("होम जाएं", "Go Home")}
        </button>
      </motion.div>
    </main>
  );
}
