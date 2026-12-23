"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/db/schema";
import { formatUZS } from "@/lib/format";
import { useCart } from "./CartContext";

const ROTATE_MS = 3800;

const TAGLINES: Record<string, string> = {
  winter: "❄ Qishki xit",
  hot: "☕ Klassik",
  tea: "🍵 Iliq va mayin",
  iced: "🧊 Salqin",
  frappe: "🥤 Muzli shirinlik",
  toasties: "🔥 Issiq toust",
  bakery: "🥐 Yangi pishgan",
};

export function HeroShowcase({ items }: { items: Product[] }) {
  const { addItem } = useCart();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [added, setAdded] = useState(false);

  const count = items.length;
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = setTimeout(next, ROTATE_MS);
    return () => clearTimeout(id);
  }, [index, paused, count, next]);

  if (count === 0) return null;
  const item = items[index];
  const isDrink = item.category !== "bakery" && item.category !== "toasties";

  const handleAdd = () => {
    addItem({
      productSlug: item.slug,
      productName: item.name,
      imageUrl: item.imageUrl,
      sizeLabel: isDrink ? "Oʻrta (350 ml)" : item.volume,
      volumeLabel: isDrink ? "350 ml" : item.volume,
      addons: [],
      unitPriceUzs: item.priceUzs,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  // Upcoming preview stack (next 2 items)
  const upcoming = [1, 2].map((o) => items[(index + o) % count]);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Stacked cards behind for depth */}
      <div aria-hidden="true" className="absolute inset-x-6 -bottom-3 h-full rounded-3xl bg-white/10 border border-white/10" />
      <div aria-hidden="true" className="absolute inset-x-12 -bottom-6 h-full rounded-3xl bg-white/5 border border-white/5" />

      <div className="relative rounded-3xl overflow-hidden bg-white text-[#222322] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)]">
        {/* Image area */}
        <div className="relative w-full aspect-[16/11] bg-[#F4F3EF] overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, scale: 1.08, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.98, x: -40 }}
              transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
            <motion.span
              key={`tag-${item.slug}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-full bg-white/90 backdrop-blur-md px-3 py-1 font-body text-label-sm font-bold text-[#6B1831] shadow-xs"
            >
              {TAGLINES[item.category] ?? "Costa tanlovi"}
            </motion.span>
            <span className="rounded-full bg-black/40 backdrop-blur-md px-2.5 py-1 font-mono text-label-sm text-white tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          </div>

          {/* Name over image */}
          <div className="absolute bottom-4 left-5 right-5 z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`title-${item.slug}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: 0.1 }}
              >
                <h3 className="font-headline text-[26px] md:text-[30px] leading-tight font-bold text-white drop-shadow">
                  {item.name}
                </h3>
                <p className="font-body text-body-md text-white/90 line-clamp-1 max-w-md">
                  {item.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Oldingi"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#6B1831] inline-flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 md:opacity-100 transition"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Keyingi"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#6B1831] inline-flex items-center justify-center shadow-sm md:opacity-100 transition"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
          </button>
        </div>

        {/* Bottom bar */}
        <div className="p-4 md:p-5 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="font-body text-label-sm text-[#5C5C5C]">{item.volume}</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={`price-${item.slug}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="font-mono text-[22px] font-bold tabular-nums text-[#6B1831]"
              >
                {formatUZS(item.priceUzs)}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/product/${item.slug}`}
              className="hidden sm:inline-flex items-center rounded-full border border-[#6B1831]/25 text-[#6B1831] px-4 py-2.5 font-body text-label-lg font-semibold hover:border-[#6B1831] transition-colors"
            >
              Batafsil
            </Link>
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-body text-label-lg font-bold text-white transition-colors ${
                added ? "bg-[#408336]" : "bg-[#6B1831] hover:bg-[#4D0929]"
              }`}
            >
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                {added ? "check" : "add_shopping_cart"}
              </span>
              {added ? "Qoʻshildi" : "Savatga"}
            </motion.button>
          </div>
        </div>

        {/* Progress segments */}
        <div className="px-4 md:px-5 pb-4 flex gap-1.5">
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${p.name} ni koʻrsatish`}
              className="relative flex-1 h-1.5 rounded-full bg-[#F2E2DA] overflow-hidden"
            >
              {i < index && <span className="absolute inset-0 bg-[#6B1831]" />}
              {i === index && (
                <motion.span
                  key={`bar-${index}-${paused}`}
                  initial={{ width: "0%" }}
                  animate={{ width: paused ? "0%" : "100%" }}
                  transition={{ duration: paused ? 0 : ROTATE_MS / 1000, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-[#6B1831]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Up next previews */}
      <div className="mt-6 grid grid-cols-2 gap-2.5">
        {upcoming.map((p, i) => (
          <button
            key={`${p.slug}-${i}`}
            type="button"
            onClick={() => setIndex((index + i + 1) % count)}
            className="group flex items-center gap-2.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 p-2 text-left transition-colors"
          >
            <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0">
              <Image src={p.imageUrl} alt={p.name} fill sizes="44px" className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="font-body text-[11px] uppercase tracking-wider text-[#F2E2DA]/80">
                {i === 0 ? "Keyingisi" : "Undan keyin"}
              </p>
              <p className="font-headline text-label-lg font-bold text-white truncate">{p.name}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
