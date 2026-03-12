import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Mic, MicOff, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FloatingCart } from "../components/FloatingCart";
import { useApp } from "../context/AppContext";
import { useCategories } from "../hooks/useQueries";
import { useVoiceSearch } from "../hooks/useVoice";

export function Home() {
  const { lang, t } = useApp();
  const navigate = useNavigate();
  const { data: categories, isLoading } = useCategories();
  const {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
  } = useVoiceSearch(lang);
  const [searchQuery, setSearchQuery] = useState("");

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening((text) => {
        setSearchQuery(text);
        navigate({ to: "/search", search: { q: text } });
      });
    }
  };

  const handleManualSearch = () => {
    if (searchQuery.trim()) {
      navigate({ to: "/search", search: { q: searchQuery } });
    }
  };

  return (
    <main className="min-h-screen pb-24">
      {/* Hero Banner */}
      <div
        className="relative overflow-hidden bg-primary"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.65 0.19 45) 0%, oklch(0.72 0.18 55) 50%, oklch(0.82 0.16 75) 100%)",
        }}
      >
        <img
          src="/assets/generated/hero-banner.dim_800x400.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply"
        />
        <div className="relative px-4 py-8 text-center text-primary-foreground">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-3xl mb-1"
          >
            बोलकर <span className="text-secondary">खरीदो</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/80 text-sm mb-6"
          >
            {t("बोलकर खोजें और खरीदें", "Speak to Search & Buy")}
          </motion.p>

          {/* Big Mic Button */}
          <motion.button
            data-ocid="search.button"
            whileTap={{ scale: 0.92 }}
            onClick={handleMicClick}
            className={`relative mx-auto w-24 h-24 rounded-full flex items-center justify-center text-white shadow-2xl transition-colors ${
              isListening
                ? "bg-destructive mic-listening"
                : "bg-primary-foreground/20 mic-pulse hover:bg-primary-foreground/30"
            }`}
            aria-label={
              isListening
                ? t("सुनना बंद करें", "Stop listening")
                : t("बोलकर खोजें", "Speak to Search")
            }
          >
            {isListening ? (
              <MicOff size={40} className="text-white" />
            ) : (
              <Mic size={40} className="text-white" />
            )}
          </motion.button>

          <AnimatePresence>
            {isListening && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 bg-black/20 rounded-xl px-4 py-3 mx-4"
              >
                <p className="text-primary-foreground/70 text-sm">
                  {t("सुन रहा हूँ...", "Listening...")}
                </p>
                {transcript && (
                  <p className="text-primary-foreground font-semibold text-lg mt-1">
                    {transcript}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!isSupported && (
            <p className="mt-3 text-primary-foreground/60 text-xs">
              {t("वॉइस सर्च उपलब्ध नहीं", "Voice search not available")}
            </p>
          )}

          <p className="mt-3 text-primary-foreground/80 font-medium text-base">
            {isListening
              ? t("बोलिए...", "Speak now...")
              : t("बोलकर खोजें", "Speak to Search")}
          </p>
        </div>
      </div>

      {/* Text Search Bar */}
      <div className="px-4 py-4 bg-muted/60 border-b border-border">
        <div className="flex gap-2">
          <input
            data-ocid="search.input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleManualSearch()}
            placeholder={t("यहाँ लिखें या बोलें...", "Type or speak to search...")}
            className="flex-1 rounded-xl border-2 border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary tap-target"
            style={{ fontSize: "16px" }}
            aria-label={t("खोज", "Search")}
          />
          <button
            type="button"
            data-ocid="search.primary_button"
            onClick={handleManualSearch}
            className="bg-primary text-primary-foreground rounded-xl px-4 tap-target flex items-center justify-center"
            aria-label={t("खोजें", "Search")}
          >
            <Search size={22} />
          </button>
        </div>
      </div>

      {/* Categories */}
      <section className="px-4 py-6">
        <h2 className="font-display font-bold text-2xl mb-4 text-foreground">
          {t("श्रेणियाँ", "Categories")}
        </h2>

        {isLoading ? (
          <div
            className="grid grid-cols-2 gap-4"
            data-ocid="categories.loading_state"
          >
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
        ) : categories && categories.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id.toString()}
                data-ocid={`category.item.${i + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  navigate({
                    to: "/category/$id",
                    params: { id: cat.id.toString() },
                  })
                }
                className="bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all p-4 flex flex-col items-center justify-center gap-3 min-h-[120px] border border-border"
                aria-label={lang === "hi" ? cat.name.hi : cat.name.en}
              >
                <span className="text-5xl" role="img">
                  {cat.icon}
                </span>
                <span className="font-semibold text-base text-foreground text-center">
                  {lang === "hi" ? cat.name.hi : cat.name.en}
                </span>
              </motion.button>
            ))}
          </div>
        ) : (
          <div
            data-ocid="categories.empty_state"
            className="text-center py-12 text-muted-foreground"
          >
            <p className="text-lg">
              {t("कोई श्रेणी नहीं मिली", "No categories found")}
            </p>
          </div>
        )}
      </section>

      <FloatingCart />
    </main>
  );
}
