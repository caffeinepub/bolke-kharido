import { useNavigate } from "@tanstack/react-router";
import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "../backend.d";
import { useApp } from "../context/AppContext";
import { getProductImage } from "../data/productImages";
import { useTTS } from "../hooks/useVoice";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { lang, t } = useApp();
  const navigate = useNavigate();
  const { speak } = useTTS();

  const name = lang === "hi" ? product.name.hi : product.name.en;
  const imageUrl = getProductImage(product.id);

  const handleListen = (e: React.MouseEvent) => {
    e.stopPropagation();
    speak(
      `${name}. ${t("कीमत", "Price")} ${Number(product.price)} ${t("रुपये", "rupees")}`,
      lang,
    );
  };

  const goToProduct = () => {
    navigate({ to: "/product/$id", params: { id: product.id.toString() } });
  };

  return (
    <motion.article
      data-ocid={`product.item.${index}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
    >
      {/* Image */}
      <button
        type="button"
        className="relative w-full block cursor-pointer"
        onClick={goToProduct}
        aria-label={`${name} - ₹${Number(product.price)}`}
      >
        <img
          src={imageUrl}
          alt={name}
          className="w-full aspect-square object-cover"
          loading="lazy"
        />
      </button>

      {/* Overlay listen button */}
      <div className="relative -mt-10 flex justify-end px-2 pb-0">
        <button
          type="button"
          className="bg-black/50 text-white rounded-full p-2 tap-target flex items-center justify-center"
          onClick={handleListen}
          aria-label={t("सुनें", "Listen")}
        >
          <Volume2 size={18} />
        </button>
      </div>

      {/* Info */}
      <button
        type="button"
        className="p-3 w-full text-left"
        onClick={goToProduct}
        aria-label={`${t("जानकारी", "Details")} - ${name}`}
      >
        <p className="font-semibold text-[1.05rem] leading-tight line-clamp-2 mb-1">
          {name}
        </p>
        <p className="text-[1.4rem] font-bold text-primary">
          ₹{Number(product.price).toLocaleString("en-IN")}
        </p>
      </button>
    </motion.article>
  );
}
