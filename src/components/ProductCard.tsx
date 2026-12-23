"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import type { Product } from "@/db/schema";
import { formatUZS } from "@/lib/format";
import { useCart } from "./CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const isDrink =
    product.category !== "bakery" && product.category !== "toasties";

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productSlug: product.slug,
      productName: product.name,
      imageUrl: product.imageUrl,
      sizeLabel: isDrink ? "Oʻrta (350 ml)" : product.volume,
      volumeLabel: isDrink ? "350 ml" : product.volume,
      addons: [],
      unitPriceUzs: product.priceUzs,
      quantity: 1,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 320, damping: 25 }}
      className="group bg-white rounded-2xl overflow-hidden flex flex-col justify-between h-full border border-[#EAE3DC] shadow-[0_2px_10px_rgba(107,24,49,0.04)] hover:border-[#6B1831]/40 hover:shadow-[0_18px_36px_-12px_rgba(107,24,49,0.18)] transition-all duration-200"
    >
      <div>
        <Link
          href={`/product/${product.slug}`}
          className="block relative overflow-hidden bg-[#F4F3EF]"
        >
          <div className="relative w-full aspect-[4/3] overflow-hidden">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-106"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent" />

            {product.category === "winter" && (
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#6B1831]/95 backdrop-blur-sm text-white px-2.5 py-1 font-body text-[11px] font-bold uppercase tracking-wider shadow-sm">
                ❄ Qishki xit
              </span>
            )}

            <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/90 backdrop-blur-md text-[#222322] px-2.5 py-0.5 font-body text-[11px] font-semibold shadow-2xs">
              {product.volume}
            </span>
          </div>
        </Link>

        <div className="p-3.5 md:p-4 flex flex-col gap-1.5">
          <Link
            href={`/product/${product.slug}`}
            className="group-hover:text-[#4D0929] transition-colors"
          >
            <h3 className="font-headline text-title-md text-[#6B1831] font-bold leading-snug line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="font-body text-label-sm text-[#5C5C5C] line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      <footer className="px-3.5 pb-3.5 md:px-4 md:pb-4 pt-1 flex items-center justify-between gap-2 border-t border-[#F4EFEA]">
        <div className="flex flex-col">
          <span className="font-mono text-mono-price tabular-nums text-[#222322] font-bold">
            {formatUZS(product.priceUzs)}
          </span>
          <Link
            href={`/product/${product.slug}`}
            className="font-body text-[11px] font-semibold text-[#8C3447] hover:text-[#6B1831] hover:underline"
          >
            Hajm va sut tanlash →
          </Link>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          type="button"
          onClick={handleQuickAdd}
          aria-label={`${product.name} savatga qoʻshish`}
          title="Savatga tez qoʻshish"
          className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 transition-colors duration-200 shadow-xs ${
            justAdded
              ? "bg-[#408336] text-white"
              : "bg-[#F2E2DA] text-[#6B1831] hover:bg-[#6B1831] hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {justAdded ? "check" : "add_shopping_cart"}
          </span>
        </motion.button>
      </footer>
    </motion.article>
  );
}
